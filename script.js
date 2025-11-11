require(["esri/views/MapView", "esri/WebMap"], (MapView, WebMap) => {
  //makes webmap
  const webmap = new WebMap({
    portalItem: {
      id: "a360604a4c69437fb79c27177f435b2b"
    }
  });

  const view = new MapView({
    map: webmap,
    container: "viewDiv"
  });

  //tracking active basemap
  let isLightGray = true;

  //function: changes basemap
  function changeBasemap() {
    if (isLightGray) {
      view.map.basemap = "topo-vector";  // switch to topo
    } else {
      view.map.basemap = "gray-vector";  // switch to light gray
    }
    isLightGray = !isLightGray; // flip the toggle
  }

  //adding event listener to the button
  document.getElementById("clickButton").addEventListener("click", changeBasemap);
});