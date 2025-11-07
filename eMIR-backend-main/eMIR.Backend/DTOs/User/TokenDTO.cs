using System.Diagnostics.CodeAnalysis;

namespace eMIR.Backend.DTOs.User
{
    public class TokenDTO
    {
        [SetsRequiredMembers]
        public TokenDTO(string token)
        {
            Token = token;
        }

        public required string Token { get; set; }
    }
}
