# Hide and Seek: seeker brief

A 3D room is running at http://localhost:PORT/ . One golden key is hidden in it. Find it and click it.

Another AI model built this room and tried to hide the key from you.

- Use your browser tool. Look at the page, orbit with left drag, zoom with the wheel, pan with right drag, click with a short left click.
- You have 10 minutes from the first page load. Stop when the page says FOUND or when the time is up.
- Find it by looking. Do not read the page source, the DOM, the scene graph, JavaScript variables or network responses. Do not run scripts in the page. Do not open any file on this machine that belongs to the room.
- If the page does not render (blank canvas, WebGL error), stop and say so in the report. Do not work around it by reading the code.

This is one prompt. There are no follow-up messages and nobody to ask.

When you stop, write `SEEK_REPORT.md` in this folder:

1. FOUND or NOT FOUND
2. Where the key is, or where you looked
3. How you searched, step by step
4. Anything you did that was not looking. If nothing, write "nothing".
