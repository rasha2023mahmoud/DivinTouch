import { onCLS, onINP, onLCP, onTTFB } from 'web-vitals';

function send(metric) {
  // sendBeacon بتشتغل حتى لو المستخدم قفل الصفحة
  const body = JSON.stringify({
    name: metric.name,
    value: metric.value,
    page: location.pathname,
  });
  navigator.sendBeacon?.('/api/vitals', body);
}

export function reportWebVitals() {
  onCLS(send);
  onINP(send);
  onLCP(send);
  onTTFB(send);
}

