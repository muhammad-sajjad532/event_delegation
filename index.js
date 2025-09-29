//event delegation
// ...existing code...
document.addEventListener('DOMContentLoaded', () => {
    const list = document.querySelector('#list');
    if (!list) return;

    // Delegate click events from the parent <ul id="list">
    list.addEventListener('click', (e) => {
        const li = e.target.closest('li');
        if (!li || !list.contains(li)) return;

        // Click on a delete button
        if (e.target.matches('button.delete')) {
            li.remove();
            return;
        }

        // Click on an edit button
        if (e.target.matches('button.edit')) {
            const content = li.querySelector('.content');
            content.contentEditable = content.isContentEditable ? 'false' : 'true';
            content.focus();
            return;
        }

        // Click anywhere on the item
        console.log('Item clicked:', li.dataset.id, li.textContent.trim());
    });

    // Example: add dynamic items
    const addBtn = document.querySelector('#add');
    if (addBtn) {
        addBtn.addEventListener('click', () => {
            const li = document.createElement('li');
            li.dataset.id = Date.now();
            li.innerHTML = `<span class="content">Item ${li.dataset.id}</span>
                            <button class="edit">Edit</button>
                            <button class="delete">Delete</button>`;
            list.appendChild(li);
        });
    }
});
// ...existing code...