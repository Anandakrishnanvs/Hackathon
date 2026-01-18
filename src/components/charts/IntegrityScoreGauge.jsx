import { useEffect, useRef } from 'react';

export default function IntegrityScoreGauge({ score = 0, size = 120 }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size / 2 - 10;

    // Clear canvas
    ctx.clearRect(0, 0, size, size);

    // Draw background arc
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, 0, false);
    ctx.strokeStyle = '#E5E7EB';
    ctx.lineWidth = 12;
    ctx.stroke();

    // Determine color based on score
    let color = '#10B981'; // green
    if (score > 30 && score <= 70) color = '#F59E0B'; // yellow
    if (score > 70) color = '#EF4444'; // red

    // Draw score arc
    const endAngle = Math.PI + (Math.PI * score) / 100;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, Math.PI, endAngle, false);
    ctx.strokeStyle = color;
    ctx.lineWidth = 12;
    ctx.lineCap = 'round';
    ctx.stroke();

    // Draw text
    ctx.fillStyle = '#111827';
    ctx.font = 'bold 24px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(Math.round(score), centerX, centerY - 5);

    ctx.fillStyle = '#6B7280';
    ctx.font = '12px sans-serif';
    ctx.fillText('Score', centerX, centerY + 15);
  }, [score, size]);

  return <canvas ref={canvasRef} width={size} height={size} />;
}

