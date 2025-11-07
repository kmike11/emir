using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace eMIR.Backend.Database.Migrations
{
    /// <inheritdoc />
    public partial class Meeting : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AttendingUserIds",
                table: "MeetingOccurrences");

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

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "UserAndOccurrenceConnection");

            migrationBuilder.AddColumn<string>(
                name: "AttendingUserIds",
                table: "MeetingOccurrences",
                type: "nvarchar(max)",
                nullable: true);
        }
    }
}
