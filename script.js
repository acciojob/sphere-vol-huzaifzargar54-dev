function volume_sphere() {

    // 1. Retrieve the radius value
    let radius = document.getElementById("radius").value;

    // 2. Convert the input into a number
    radius = Number(radius);

    // 3. Validate the radius
    if (radius < 0 || !Number.isFinite(radius)) {
        alert("Please enter a valid non-negative radius");
        return false;
    }

    // 4. Calculate the volume of the sphere
    let volume = (4 / 3) * Math.PI * Math.pow(radius, 3);

    // 5. Round the result to 4 decimal places
    volume = volume.toFixed(4);

    // 6. Display the result in the volume input field
    document.getElementById("volume").value = volume;

    return false;
}

window.onload = document.getElementById('MyForm').onsubmit = volume_sphere;