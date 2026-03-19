import net from 'node:net'

const clients = [];
const server = net.createServer((socket) => {
   console.log("Client connected")

   clients.push(socket);

   console.log(`Total connected clients: ${clients.length}`);

   socket.write("Welcome to the TCP Chat! \n");
   socket.write("Type your message and press Enter to broadcast. \n");

   socket.on('data', (data) => {
    const message = data.toString().trim();

    clients.forEach((clients) => {
        clients.write(`Client Says: ${message} \n`)
    })
   });

   socket.on('end', () => {
    const index = clients.indexOf(socket)

    if(index !== -1) {
        clients.splice(index, 1)
    }

    console.log("A client disconnected");
    console.log(`Total connected clients: ${clients.length}`);

   });

   socket.on('error', (err) => {
    console.log('error:', err);
   });

   });
server.listen(3000, () => {
    console.log("Server is running on port 3000")
})