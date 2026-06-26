let map;

const kpuLibrary = {
  lat: 49.132039,
  lng: -122.871329
};

function initMap() {
  map = new google.maps.Map(document.getElementById("map"), {
    center: kpuLibrary,
    zoom: 14
  });

  new google.maps.Marker({
    position: kpuLibrary,
    map: map,
    title: "KPU Surrey Library"
  });
}

function getLocation() {
  const status = document.getElementById("status");

  if (navigator.geolocation) {
    status.innerHTML = "Getting your location...";
    navigator.geolocation.getCurrentPosition(showPosition, showError);
  } else {
    status.innerHTML = "Geolocation is not supported by this browser.";
  }
}

function showPosition(position) {
  const userLocation = {
    lat: position.coords.latitude,
    lng: position.coords.longitude
  };

  map.setCenter(userLocation);
  map.setZoom(13);

  new google.maps.Marker({
    position: userLocation,
    map: map,
    title: "Your Current Location"
  });

  const routeLine = new google.maps.Polyline({
  path: [userLocation, kpuLibrary],
  geodesic: true,
  strokeColor: "#0066cc",
  strokeOpacity: 1.0,
  strokeWeight: 4
});

routeLine.setMap(map);

  const distance = calculateDistance(
    userLocation.lat,
    userLocation.lng,
    kpuLibrary.lat,
    kpuLibrary.lng
  );

  document.getElementById("status").innerHTML = "Your location has been found.";
  document.getElementById("distance").innerHTML =
    "Distance to KPU Surrey Library: " + distance.toFixed(2) + " km";
}

function calculateDistance(lat1, lon1, lat2, lon2) {
  const earthRadius = 6371;

  const dLat = toRadians(lat2 - lat1);
  const dLon = toRadians(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(lat1)) *
      Math.cos(toRadians(lat2)) *
      Math.sin(dLon / 2) *
      Math.sin(dLon / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));

  return earthRadius * c;
}

function toRadians(degrees) {
  return degrees * (Math.PI / 180);
}

function showError(error) {
  const status = document.getElementById("status");

  if (error.code === error.PERMISSION_DENIED) {
    status.innerHTML = "Location permission was denied.";
  } else if (error.code === error.POSITION_UNAVAILABLE) {
    status.innerHTML = "Location information is unavailable.";
  } else if (error.code === error.TIMEOUT) {
    status.innerHTML = "The request to get location timed out.";
  } else {
    status.innerHTML = "An unknown error occurred.";
  }
}