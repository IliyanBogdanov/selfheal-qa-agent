import { createServer } from "node:http";

// BUG=1 ships a deliberately broken build, so evals can check that a test really catches it.
const broken = process.env.BUG === "1";
const port = Number(process.env.PORT ?? 3000);

const page = `<!doctype html><title>Todo</title>
<h1>Todo</h1>
<form><label>New task <input id="task"></label> <button>Add</button></form>
<p role="alert" id="error"></p>
<ul aria-label="Tasks"></ul>
<p data-testid="count">0 open</p>
<script>
const broken = ${broken};
const list = document.querySelector("ul");
const count = () => document.querySelector("[data-testid=count]").textContent =
  list.querySelectorAll("input:not(:checked)").length + " open";
document.querySelector("form").addEventListener("submit", (e) => {
  e.preventDefault();
  const input = document.querySelector("#task");
  const text = input.value.trim();
  document.querySelector("#error").textContent = text || broken ? "" : "Task cannot be empty";
  if (!text && !broken) return;
  const li = document.createElement("li");
  const label = document.createElement("label");
  const box = Object.assign(document.createElement("input"), { type: "checkbox" });
  box.addEventListener("change", () => { if (!broken) count(); });
  label.append(box, " " + text);
  li.append(label);
  list.append(li);
  input.value = "";
  count();
});
</script>`;

createServer((_req, res) => {
  res.writeHead(200, { "content-type": "text/html; charset=utf-8" });
  res.end(page);
}).listen(port, "127.0.0.1", () => console.log(`demo app on http://127.0.0.1:${port} (broken: ${broken})`));
