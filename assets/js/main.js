// Image Modal/Lightbox functionality
document.addEventListener('DOMContentLoaded', function() {
  // Get the modal
  var modal = document.getElementById('image-modal');

  if (!modal) return; // Exit if no modal on page

  // Get the modal image and caption elements
  var modalImg = document.getElementById('modal-image');
  var captionText = document.getElementById('modal-caption');
  var closeBtn = document.getElementsByClassName('modal-close')[0];

  // Get all image enlargement links
  var imageLinks = document.getElementsByClassName('image-enlarge');

  // Add click handlers to all image links
  for (var i = 0; i < imageLinks.length; i++) {
    imageLinks[i].onclick = function(e) {
      e.preventDefault();
      modal.style.display = 'block';
      modalImg.src = this.getAttribute('data-image');

      // Get the caption from the figure if it exists
      var figure = this.closest('figure');
      if (figure) {
        var figcaption = figure.querySelector('figcaption');
        if (figcaption) {
          captionText.innerHTML = figcaption.innerHTML;
        }
      }
    }
  }

  // Close modal when clicking the X
  if (closeBtn) {
    closeBtn.onclick = function() {
      modal.style.display = 'none';
    }
  }

  // Close modal when clicking outside the image
  modal.onclick = function(e) {
    if (e.target === modal) {
      modal.style.display = 'none';
    }
  }

  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && modal.style.display === 'block') {
      modal.style.display = 'none';
    }
  });
});
