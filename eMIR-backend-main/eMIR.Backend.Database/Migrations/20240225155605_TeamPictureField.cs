using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace eMIR.Backend.Database.Migrations
{
    /// <inheritdoc />
    public partial class TeamPictureField : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<byte[]>(
                name: "Picture",
                table: "Teams",
                type: "varbinary(max)",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "Picture",
                table: "Teams");
        }
    }
}
