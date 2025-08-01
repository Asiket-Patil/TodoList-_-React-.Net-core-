using TodoApi.Models;
using TodoApi.Repositories;

namespace TodoApi.Services
{
    public class TodoService : ITodoService
    {
        private readonly ITodoRepository _repository;

        public TodoService(ITodoRepository repository)
        {
            _repository = repository;
        }

        public async Task<IEnumerable<Todo>> GetAllTodos() => await _repository.GetAllAsync();

        public async Task<Todo?> GetTodoById(int id) => await _repository.GetByIdAsync(id);

        public async Task<Todo> CreateTodo(Todo todo) => await _repository.AddAsync(todo);

        public async Task<Todo> UpdateTodo(Todo todo) => await _repository.UpdateAsync(todo);

        public async Task<bool> DeleteTodo(int id) => await _repository.DeleteAsync(id);
    }
}
