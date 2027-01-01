const replaceState = history.replaceState.bind(history);

history.replaceState = (state, title, url) => {
  const isUnchanged =
    url === undefined &&
    JSON.stringify(state) === JSON.stringify(history.state);

  if (!isUnchanged) replaceState(state, title, url);
};
