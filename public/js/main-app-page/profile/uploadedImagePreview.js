const imageInput = document.getElementById('file-selector');
const imagePreview = document.getElementById('imagePreview');

imageInput.addEventListener('change', function(event) {
    
    const file = event.target.files[0]; 

    if (file) {

        const objectUrl = URL.createObjectURL(file);
        imagePreview.src = objectUrl;
        imagePreview.style.display = 'block';
        imagePreview.onload = () => {
            URL.revokeObjectURL(objectUrl);
        };

    } else {

        imagePreview.src = '';
        imagePreview.style.display = 'none';

    }

});