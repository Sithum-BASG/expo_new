import Lightbox from 'yet-another-react-lightbox';
import Captions from 'yet-another-react-lightbox/plugins/captions';
import 'yet-another-react-lightbox/styles.css';
import 'yet-another-react-lightbox/plugins/captions.css';

interface GallerySlide {
  src: string;
  alt: string;
  title: string;
  description: string;
}

interface GalleryLightboxProps {
  open: boolean;
  close: () => void;
  index: number;
  slides: GallerySlide[];
}

export default function GalleryLightbox({
  open,
  close,
  index,
  slides,
}: GalleryLightboxProps) {
  return (
    <Lightbox
      open={open}
      close={close}
      index={index}
      slides={slides}
      plugins={[Captions]}
      captions={{ descriptionTextAlign: 'start', descriptionMaxLines: 6 }}
      controller={{ closeOnBackdropClick: true }}
      styles={{
        container: { backgroundColor: 'rgba(12, 12, 12, 0.95)' },
        captionsTitle: {
          color: '#E8C896',
          fontFamily: 'Kanit, sans-serif',
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
        },
        captionsDescription: {
          color: '#D8D8D8',
          fontFamily: 'Kanit, sans-serif',
        },
      }}
    />
  );
}
