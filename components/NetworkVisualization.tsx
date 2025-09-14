'use client';

import { useEffect, useRef, useState } from 'react';
import { MOCK_USERS } from '@/lib/constants';
import { generateNetworkNodes } from '@/lib/utils';
import { NetworkNode } from '@/lib/types';

export function NetworkVisualization() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [nodes, setNodes] = useState<NetworkNode[]>([]);
  const [hoveredNode, setHoveredNode] = useState<string | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const radius = Math.min(centerX, centerY) * 0.6;

    const networkNodes = generateNetworkNodes(MOCK_USERS, centerX, centerY, radius);
    setNodes(networkNodes);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw connections
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.3)';
    ctx.lineWidth = 2;
    
    nodes.forEach((node, i) => {
      nodes.forEach((otherNode, j) => {
        if (i < j && Math.random() > 0.7) { // Random connections
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(otherNode.x, otherNode.y);
          ctx.stroke();
        }
      });
    });

    // Draw nodes
    nodes.forEach((node) => {
      const isHovered = hoveredNode === node.id;
      const radius = isHovered ? 25 : 20;
      
      // Node glow effect
      if (isHovered) {
        ctx.shadowColor = '#60a5fa';
        ctx.shadowBlur = 20;
      } else {
        ctx.shadowColor = '#60a5fa';
        ctx.shadowBlur = 10;
      }
      
      // Draw node
      ctx.beginPath();
      ctx.arc(node.x, node.y, radius, 0, 2 * Math.PI);
      ctx.fillStyle = isHovered ? '#3b82f6' : '#60a5fa';
      ctx.fill();
      
      // Reset shadow
      ctx.shadowBlur = 0;
      
      // Draw user initial
      ctx.fillStyle = 'white';
      ctx.font = `${isHovered ? '14px' : '12px'} Inter, sans-serif`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      ctx.fillText(node.user.displayName.charAt(0), node.x, node.y);
    });
  }, [nodes, hoveredNode]);

  const handleMouseMove = (event: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const rect = canvas.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    let foundNode = null;
    for (const node of nodes) {
      const distance = Math.sqrt((x - node.x) ** 2 + (y - node.y) ** 2);
      if (distance <= 25) {
        foundNode = node.id;
        break;
      }
    }

    setHoveredNode(foundNode);
  };

  const handleMouseLeave = () => {
    setHoveredNode(null);
  };

  return (
    <div className="relative w-full h-full">
      <canvas
        ref={canvasRef}
        width={800}
        height={600}
        className="w-full h-full cursor-pointer"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
      />
      
      {/* Central logo */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-20 h-20 rounded-full bg-dark-surface border-2 border-network-blue shadow-glow-strong flex items-center justify-center animate-pulse-glow">
          <div className="w-12 h-12 rounded-full bg-network-blue flex items-center justify-center">
            <span className="text-white font-bold text-xl">A</span>
          </div>
        </div>
      </div>

      {/* Tooltip */}
      {hoveredNode && (
        <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-dark-surface border border-dark-border rounded-lg p-3 shadow-modal pointer-events-none">
          {(() => {
            const node = nodes.find(n => n.id === hoveredNode);
            if (!node) return null;
            
            return (
              <div className="text-center">
                <p className="font-medium text-white">{node.user.displayName}</p>
                <p className="text-sm text-gray-400">{node.user.bio}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {node.user.followers} followers • {node.user.skills.join(', ')}
                </p>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}
