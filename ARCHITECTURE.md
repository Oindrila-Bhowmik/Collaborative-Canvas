## Overview
The application uses a client-server model with WebSockets for real-time communication.

## Client
The client captures mouse movements on the canvas and sends drawing coordinates to the server.

## Server
The server receives drawing data and broadcasts it to all connected clients.

## Data Format
{
  "type": "draw",
  "x": number,
  "y": number
}

## Conflict Handling
No conflict resolution is implemented. All strokes are drawn as received.

## Design Choice
The project was kept minimal to focus on real-time communication fundamentals.
