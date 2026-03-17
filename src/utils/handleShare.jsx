export const handleEnroll = (message) => {
        const url = `https://wa.me/+91${import.meta.env.VITE_PHONE}?text=${encodeURIComponent(message)}`;
        window.open(url, "_blank");
    };