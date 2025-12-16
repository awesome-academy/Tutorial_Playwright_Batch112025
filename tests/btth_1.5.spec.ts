import { test, expect } from '@playwright/test';

// This uses the Playwright TodoMVC demo app
const TODO_URL = 'https://demo.playwright.dev/todomvc/#/';

test.describe('TodoMVC basic operations', () => {
	test('add, toggle, assert first, and delete with filter', async ({ page }) => {
		// 1. Truy cập trang
		await page.goto(TODO_URL);

		const newTodo = page.getByPlaceholder('What needs to be done?');

		// 2. Thêm 3 công việc: Task A, Task B, Task C
		const tasks = ['Task A', 'Task B', 'Task C'];
		for (const task of tasks) {
			await newTodo.fill(task);
			await newTodo.press('Enter');
		}

		const todoItems = page.locator('.todo-list li');
		await expect(todoItems).toHaveCount(3);

		// 3. Tick chọn công việc thứ 2 (dùng .nth(1))
		await todoItems.nth(1).locator('.toggle').check();
		await expect(todoItems.nth(1)).toHaveClass(/completed/);

		// 4. Kiểm tra task đầu tiên là Task A (dùng .first())
		await expect(todoItems.first().locator('label')).toHaveText('Task A');

		// 5. Dùng .filter() để chọn task có nội dung "Task C" và xóa nó
		const taskC = todoItems.filter({ hasText: 'Task C' }).first();
		// Button hiển thị khi hover
		await taskC.hover();
		await taskC.locator('.destroy').click();

		// Verify Task C đã bị xóa
		await expect(todoItems).toHaveCount(2);
		await expect(todoItems.filter({ hasText: 'Task C' })).toHaveCount(0);
	});
});
