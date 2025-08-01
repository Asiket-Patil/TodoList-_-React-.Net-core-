using TodoApi.Models;

namespace TodoApi.Services
{
    public interface ITodoService
    {
        Task<IEnumerable<Todo>> GetAllTodos();
        Task<Todo?> GetTodoById(int id);
        Task<Todo> CreateTodo(Todo todo);
        Task<Todo> UpdateTodo(Todo todo);
        Task<bool> DeleteTodo(int id);
    }
}
