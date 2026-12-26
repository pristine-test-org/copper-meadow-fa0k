// Test only: a panel that comes a moment after the page.
setTimeout(() => {
  const panel = document.createElement("section");
  panel.innerHTML = "<h2>Opening hours</h2><p>The meadow is open from eight until the evening bell rings.</p>";
  document.querySelector("main")!.append(panel);
}, 60000);
