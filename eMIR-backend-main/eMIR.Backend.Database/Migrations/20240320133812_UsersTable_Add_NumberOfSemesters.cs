using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace eMIR.Backend.Database.Migrations
{
    /// <inheritdoc />
    public partial class UsersTable_Add_NumberOfSemesters : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "NumberOfSemesters",
                table: "Users",
                type: "int",
                nullable: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "NumberOfSemesters",
                table: "Users");
        }
    }
}
