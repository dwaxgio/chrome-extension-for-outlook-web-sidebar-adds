// Remove Outlook ads
function removeAds() {
  // Select all elements with GssDD class (the ads)
  const ads = document.querySelectorAll('.GssDD');
  ads.forEach(ad => {
    ad.remove();
  });
}

// Execute when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', removeAds);
} else {
  removeAds();
}

// Also execute when page changes (for dynamically inserted ads)
const observer = new MutationObserver(removeAds);
observer.observe(document.body, {
  childList: true,
  subtree: true
});
