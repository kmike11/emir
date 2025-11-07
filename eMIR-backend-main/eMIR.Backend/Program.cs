using eMIR.Backend.Database.DbContext;
using eMIR.Backend.Repositories;
using eMIR.Backend.Repositories.Core;
using eMIR.Backend.Services;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.Net.Http.Headers;
using Microsoft.OpenApi.Models;
using System.Text;
using System.Text.Json.Serialization;
using Polly;
using Microsoft.EntityFrameworkCore;


namespace eMIR.Backend
{
    public class Program
    {
        public static void Main(string[] args)
        {
            CreateDirectoryIfNotExists();

            var builder = WebApplication.CreateBuilder(args);

            // Setting the cors policy
            const string MyAllowSpecificOrigins = "_myAllowSpecificOrigins";
            builder.Services.AddCors(options =>
            {
                options.AddPolicy(name: MyAllowSpecificOrigins,
                    policy =>
                    {
                        policy.AllowAnyOrigin(); // Set the origin
                        policy.AllowAnyMethod();
                        policy.WithHeaders("content-type");
                        policy.WithHeaders("content-type", "Authorization");
                        policy.WithExposedHeaders("Access-Control-Allow-Origin");
                    });

            });

            // Add services to the container.

            builder.Services.AddControllers().AddJsonOptions(options =>
            {
                options.JsonSerializerOptions.ReferenceHandler = ReferenceHandler.IgnoreCycles;
            });

            builder.Services.AddDbContext<EmirContext>();
            builder.Services.AddAutoMapper(typeof(EmirContext).Assembly, typeof(UserService).Assembly, typeof(TeamService).Assembly, typeof(MeetingOccurrenceService).Assembly, typeof(CommentService).Assembly);
            builder.Services.AddScoped<IUserRepository, UserRepository>();
            builder.Services.AddScoped<UserService>();
            builder.Services.AddScoped<ITeamRepository, TeamRepository>();
            builder.Services.AddScoped<TeamService>();
            builder.Services.AddScoped<IMeetingOccurrenceRepository, MeetingOccurenceRepository>();
            builder.Services.AddScoped<MeetingOccurrenceService>();
            builder.Services.AddScoped<ICommentRepository, CommentRepository>();
            builder.Services.AddScoped<CommentService>();


            if (builder.Environment.IsDevelopment())
            {
                // Learn more about configuring Swagger/OpenAPI at https://aka.ms/aspnetcore/swashbuckle
                builder.Services.AddEndpointsApiExplorer();
                builder.Services.AddSwaggerGen(options =>
                {
                    options.AddSecurityDefinition("token", new OpenApiSecurityScheme
                    {
                        Type = SecuritySchemeType.Http,
                        In = ParameterLocation.Header,
                        Name = HeaderNames.Authorization,
                        Scheme = "Bearer"
                    });

                    options.OperationFilter<SecureEndpointAuthRequirementFilter>();

                });
            }

            builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
                .AddJwtBearer(options =>
                {
                    var jwtIssuer = builder.Configuration.GetSection("AppSettings:Jwt:Issuer").Get<string>();
                    var jwtAudience = builder.Configuration.GetSection("AppSettings:Jwt:Audience").Get<string>();
                    var jwtKey = builder.Configuration.GetSection("AppSettings:Jwt:Key").Get<string>();

                    if (jwtKey is null)
                    {
                        throw new Exception("jwtKey cannot be found!");
                    }

                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidateAudience = true,
                        ValidateLifetime = true,
                        ValidateIssuerSigningKey = true,
                        ValidIssuer = jwtIssuer,
                        ValidAudience = jwtAudience,
                        IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtKey))
                    };
                });


            var app = builder.Build();

            // Configure the HTTP request pipeline.
            if (app.Environment.IsDevelopment())
            {
                app.UseSwagger();
                app.UseSwaggerUI();
            }

            // Setting the application URL
            var configuration = new ConfigurationBuilder().SetBasePath(Directory.GetCurrentDirectory()).AddJsonFile("appsettings.json").Build();
            string? applicationUrl = configuration.GetSection("AppSettings")["ApplicationUrl"];

            if (applicationUrl != null)
            {
                app.Urls.Add(applicationUrl);
            }
            else
            {
                app.Urls.Add("http://+:3501");
            }

            //app.UseHttpsRedirection();


            app.UseCors(MyAllowSpecificOrigins);

            app.UseAuthorization();

            app.MapControllers();


            EnsureDatabaseIsReady(app);

            app.Run();
        }

        private static void EnsureDatabaseIsReady(WebApplication app)
        {
            using (var scope = app.Services.CreateScope())
            {
                var services = scope.ServiceProvider;
                var dbContext = services.GetRequiredService<EmirContext>();

                var retryPolicy = Policy.Handle<Exception>()
                    .WaitAndRetry(new[]
                    {
                        TimeSpan.FromSeconds(2),
                        TimeSpan.FromSeconds(5),
                        TimeSpan.FromSeconds(10)
                    }, (exception, timeSpan, retryCount, context) =>
                    {
                        Console.WriteLine($"Attempt {retryCount} to apply EF Core migrations failed. Retrying in {timeSpan.Seconds} seconds...");
                    });

                retryPolicy.Execute(() =>
                {
                    dbContext.Database.Migrate();
                });

                Console.WriteLine("Database ready and EF Core migrations applied.");
            }
        }

        private static void CreateDirectoryIfNotExists()
        {
            // Get the directory path from the file path
            string directoryPath = Path.Combine(AppContext.BaseDirectory, "Data");

            if (!Directory.Exists(directoryPath))
            {
                // Create the directory if it doesn't exist
                Directory.CreateDirectory(directoryPath);
            }
        }
    }
}