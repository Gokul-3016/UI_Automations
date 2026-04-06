await page.locator('#dropdown-id').selectOption('value-123');

await page.locator('#search-input').fill('Lon');
// Wait for and click the suggestion
await page.locator('.suggestion-item').filter({ hasText: 'London' }).click();

// Locate the source and target elements
const source = page.locator('#item-to-drag');
const target = page.locator('#drop-zone');

// Perform the drag and drop
await source.dragTo(target);


await page.locator('#item-to-drag').hover();
await page.mouse.down();
await page.locator('#drop-zone').hover();
// Optional: Move again slightly or hover twice for dragover events
await page.mouse.up();

// File upload by drag and drop 
await page.dispatchEvent('#drop_zone', 'drop', {
  dataTransfer: await page.evaluateHandle(() => {
    const dt = new DataTransfer();
    const file = new File(['content'], 'filename.txt', { type: 'text/plain' });
    dt.items.add(file);
    return dt;
  })
});

//file upload 
await page.getByLabel('Upload file').setInputFiles('path/to/file.pdf');


