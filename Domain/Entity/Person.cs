using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Text.Json.Serialization;
using System.Threading.Tasks;

namespace Domain.Entity
{
    public class Person
    {
        [Key]
        public int Id { get; set; }
        public string Name { get; set; }
        public string Telephone { get; set; }
        public string Email { get; set; }

        public Person() { }

        [JsonConstructor]
        public Person(int id, string name, string telephone, string email)
        {
            Id = id;
            Name = name;
            Telephone = telephone;
            Email = email;        
        }

        public Person(string name, string telephone, string email)
        {
            Name = name;
            Telephone = telephone;
            Email = email;        
        }
    }
}