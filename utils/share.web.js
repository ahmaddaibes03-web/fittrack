export const Share = {
  async share({ message }) {
    if (navigator.share) {
      return navigator.share({ text: message });
    }
    if (navigator.clipboard) {
      await navigator.clipboard.writeText(message);
      window.alert('Aktivite özeti kopyalandı.');
    } else {
      window.prompt('Aktivite özetini kopyalayın:', message);
    }
  },
};
