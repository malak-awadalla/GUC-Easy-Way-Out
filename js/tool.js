// Tools that open inside the site: tool.html?tool=rooms shows Free Rooms.
// To add one, put it here and link its card to tool.html?tool=its-name.
// Some sites (Google, Coursera, Udemy...) refuse to be shown this way and need a normal link.
const tools = {
  converter: ['GPA Converter', 'https://www.gpa-converter.sherlemious.com/'],
  groups: ['Switching Groups', 'https://guc-switching-groups.vercel.app/'],
  calculy: ['Calculy', 'https://wispoflife.github.io/calculy/'],
  rooms: ['Free Rooms', 'https://guc-free-rooms.vercel.app/'],
};

const name = new URLSearchParams(location.search).get('tool');

if (Object.keys(tools).includes(name)) {
  const [title, address] = tools[name];
  const frame = document.querySelector('#tool');
  document.title = title + ' | GUC Easy Way Out';
  document.querySelector('#open-alone').href = address;
  frame.title = title;
  frame.addEventListener('load', () => document.querySelector('.tool-loading').remove(), { once: true });
  frame.src = address;
} else {
  location.replace('index.html');
}
