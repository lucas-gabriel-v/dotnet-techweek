using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Domain.Entity;

namespace Domain.Interface
{
    public interface IPerson
    {
        Task<IEnumerable<Person>> GetAll();

        Task<Person> GetId(int id);

        Task<Person> Insert(Person person);

        Task<Person> Delete(int id);

        void Update(Person person);
    }
}