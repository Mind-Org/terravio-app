export function useDownload() {
  const downloadImage = (url) => {
    const newTab = window.open(url, "_blank", "noopener,noreferrer");

    if (newTab) {
      setTimeout(() => {
        const link = document.createElement("a");
        link.href = url;
        link.download = "downloaded-image.jpg";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
      }, 500);
    }
  };

  return { downloadImage };
}
