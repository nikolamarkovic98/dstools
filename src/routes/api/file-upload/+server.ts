// src/routes/api/file-upload/+server.ts

export async function POST({ request }) {
    const formData = await request.formData();

    // Get the file (assuming input name="file")
    const file = formData.get('file');

    console.log('Uploaded file:', file);

    // Example: log file details
    if (file) {
        console.log('File name:', file.name);
        console.log('File type:', file.type);
        console.log('File size:', file.size);

        const text = await file.text();
        console.log(text);
    }

    return new Response(JSON.stringify({
        message: 'hello world',
        success: true
    }), {
        headers: { 'Content-Type': 'application/json' }
    });
}