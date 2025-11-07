using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace eMIR.Backend.Database.Migrations
{
    /// <inheritdoc />
    public partial class MeetingOccurrenceUserConnection : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserAndOccurrenceConnection");

            migrationBuilder.AlterColumn<string>(
                name: "Role",
                table: "Users",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "",
                oldClrType: typeof(string),
                oldType: "nvarchar(max)",
                oldNullable: true);

            migrationBuilder.CreateTable(
                name: "MeetingOccurrenceUser",
                columns: table => new
                {
                    MeetingsOccurrenceId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    UsersUserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_MeetingOccurrenceUser", x => new { x.MeetingsOccurrenceId, x.UsersUserId });
                    table.ForeignKey(
                        name: "FK_MeetingOccurrenceUser_MeetingOccurrences_MeetingsOccurrenceId",
                        column: x => x.MeetingsOccurrenceId,
                        principalTable: "MeetingOccurrences",
                        principalColumn: "OccurrenceId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_MeetingOccurrenceUser_Users_UsersUserId",
                        column: x => x.UsersUserId,
                        principalTable: "Users",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_MeetingOccurrenceUser_UsersUserId",
                table: "MeetingOccurrenceUser",
                column: "UsersUserId");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "MeetingOccurrenceUser");

            migrationBuilder.AlterColumn<string>(
                name: "Role",
                table: "Users",
                type: "nvarchar(max)",
                nullable: true,
                oldClrType: typeof(string),
                oldType: "nvarchar(max)");

            migrationBuilder.CreateTable(
                name: "UserAndOccurrenceConnection",
                columns: table => new
                {
                    UserId = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    OccurrenceId = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_UserAndOccurrenceConnection", x => new { x.UserId, x.OccurrenceId });
                    table.ForeignKey(
                        name: "FK_UserAndOccurrenceConnection_MeetingOccurrences_OccurrenceId",
                        column: x => x.OccurrenceId,
                        principalTable: "MeetingOccurrences",
                        principalColumn: "OccurrenceId",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_UserAndOccurrenceConnection_Users_UserId",
                        column: x => x.UserId,
                        principalTable: "Users",
                        principalColumn: "UserId",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_UserAndOccurrenceConnection_OccurrenceId",
                table: "UserAndOccurrenceConnection",
                column: "OccurrenceId");
        }
    }
}
