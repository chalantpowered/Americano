export const States = ["done", "active", "queued"];

export const Levels = [
  { Name: "ground", Percent: 100, State: "done", Note: "repository, conventions, legal notices" },
  { Name: "engine", Percent: 0, State: "active", Note: "core runtime on Apple Silicon: cpu translation, memory map, kernel services" },
  { Name: "graphics", Percent: 0, State: "queued", Note: "translate the gpu command stream to Metal" },
  { Name: "audio", Percent: 0, State: "queued", Note: "mix and output game audio through Core Audio" },
  { Name: "input", Percent: 0, State: "queued", Note: "map controllers and keyboard to the game's input" },
  { Name: "first boot", Percent: 0, State: "queued", Note: "a user-supplied game reaches its first frame" }
];

export const Overall = (Items = Levels) => Math.round(Items.reduce((Sum, Item) => Sum + Item.Percent, 0) / Items.length);
