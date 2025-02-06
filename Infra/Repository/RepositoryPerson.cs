using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain.Entity;
using Domain.Interface;
using Microsoft.EntityFrameworkCore;

namespace Infra.Repository
{
    public class RepositoryPerson : IPerson
    {
        private readonly AppContextDB _db;

        public RepositoryPerson(AppContextDB db)
        {
            _db = db;
        }

        public async Task<Person> Delete(int id)
        {
            var person = await GetId(id);

            if (person == null)
            {
                throw new ArgumentNullException(nameof(person));
            }
            
            _db.People.Remove(person);
            _db.SaveChanges(); // isso foi necessário para poder deletar o objeto

            return person;
        }

        public async Task<IEnumerable<Person>> GetAll()
        {
            return await _db.People.ToListAsync();
        }

        public async Task<Person> GetId(int id)
        {
            var person = await _db.People.FindAsync(id);
            
            if (person == null) 
            {
                throw new ArgumentNullException(nameof(person));
            }
                
            
            return person;
        }

        public async Task<Person> Insert(Person person)
        {
            ArgumentNullException.ThrowIfNull(person);

            await _db.People.AddAsync(person);
            await _db.SaveChangesAsync();

            return person;
        }

        public void Update(Person person)
        {
            if (person == null)
                throw new ArgumentNullException(nameof(person));

            _db.People.Update(person);
            _db.SaveChanges(); // isso foi necessário para poder deletar o objeto
        }
    }
}