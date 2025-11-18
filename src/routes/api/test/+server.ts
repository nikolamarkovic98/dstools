// src/routes/api/test/+server.js

export function GET() {
	return new Response(JSON.stringify(
        {
            message: 'hello world',
            success: true
        }), {
		headers: { 'Content-Type': 'application/json' }
	});
}