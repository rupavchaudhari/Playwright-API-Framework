
import { createServer } from 'http';

const server = createServer((req, res) => {
    console.log('Requested URL:', req.url);
    console.log('Requested Method:', req.method);

    if (req.url === '/users/1' && req.method === 'GET') {
        res.writeHead(200, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            id: 1,
            name: 'John',
            username: 'john',
            email: 'john@gmail.com'
        }));

    } else if (req.url === '/users/invalid' && req.method === 'GET') {
        res.writeHead(400, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Bad request'
        }));

    } else if (req.url === '/users/unauthorized' && req.method === 'GET') {
        res.writeHead(401, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Unauthorized access'
        }));

    } else if (req.url === '/users/server-error' && req.method === 'GET') {
        res.writeHead(500, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Internal server error'
        }));

    } else {
        res.writeHead(404, {
            'Content-Type': 'application/json'
        });
        res.end(JSON.stringify({
            message: 'Resource not found'
        }));
    }
});

server.listen(3001, () => {
    console.log('Mock API server running on port 3001');
});
