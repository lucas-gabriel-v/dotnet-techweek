using Domain.Interface;
using Domain.Entity;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;

namespace AppAPI.Controller
{
    [ApiController]
    [Route("api/[controller]")]
    public class PersonController : ControllerBase
    {
        private readonly IPerson _person;

        public PersonController(IPerson person)
        {
            _person = person;
        }

        [HttpGet]
        [Route("get")]
        public async Task<IActionResult> Get()
        {
            var person = await _person.GetAll();

            return Ok(person);
        }

        [HttpGet("{id:int}")]
        public async Task<IActionResult> GetOne(int id)
        {
            var person = await _person.GetId(id);

            return Ok(person);
        }

        [HttpPost]
        [Route("save")]
        public async Task<IActionResult> Save([FromBody] Person person)
        {
            var personResult = await _person.Insert(person);

            return Ok(personResult);
        }

        [HttpDelete("delete/{id:int}")]
        public async Task<IActionResult> Delete(int id)
        {
            var personResult = await _person.Delete(id);

            return Ok(personResult);
        }

        [HttpPut("update")]
        public IResult Update([FromBody] Person person)
        {
            _person.Update(person);

            return Results.Ok();
        }
    }
}