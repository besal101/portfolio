"use client";

import { useEffect, useRef } from "react";

const WebGLBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const gl = canvas.getContext("webgl", {
      antialias: false,
      depth: false,
      stencil: false,
      premultipliedAlpha: false,
      preserveDrawingBuffer: false,
    });

    if (!gl) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 1.5);

    const resize = () => {
      const w = Math.floor(window.innerWidth * dpr);
      const h = Math.floor(window.innerHeight * dpr);

      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }

      canvas.style.width = window.innerWidth + "px";
      canvas.style.height = window.innerHeight + "px";
      gl.viewport(0, 0, canvas.width, canvas.height);
    };

    resize();
    window.addEventListener("resize", resize, { passive: true });

    // Vertex shader
    const vertexShaderSource = `
      attribute vec2 position;
      void main() {
        gl_Position = vec4(position, 0.0, 1.0);
      }
    `;

    // Fragment shader - elegant geometric background
    const fragmentShaderSource = `
      precision mediump float;
      uniform vec2 u_res;
      uniform float u_time;

      // Simple hash function
      float hash21(vec2 p) {
        return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
      }

      // Smooth noise
      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        vec2 u = f * f * (3.0 - 2.0 * f);
        
        return mix(
          mix(hash21(i), hash21(i + vec2(1.0, 0.0)), u.x),
          mix(hash21(i + vec2(0.0, 1.0)), hash21(i + vec2(1.0, 1.0)), u.x),
          u.y
        );
      }

      // Subtle geometric patterns
      float geometricPattern(vec2 uv, float time) {
        vec2 gv = fract(uv * 8.0) - 0.5;
        vec2 id = floor(uv * 8.0);
        
        float d = length(gv);
        float m = smoothstep(0.3, 0.25, d);
        
        // Add subtle animation based on cell ID
        float seed = hash21(id);
        float pulse = sin(time * 2.0 + seed * 6.28) * 0.5 + 0.5;
        m *= smoothstep(0.6, 1.0, pulse);
        
        return m * 0.1;
      }

      // Flowing lines
      float flowingLines(vec2 uv, float time) {
        float lines = 0.0;
        
        // Horizontal flowing lines
        for(int i = 0; i < 3; i++) {
          float y = sin(uv.x * 2.0 + time * 0.8 + float(i) * 2.0) * 0.1;
          float line = smoothstep(0.02, 0.0, abs(uv.y + y - (float(i) - 1.0) * 0.3));
          lines += line * (0.5 + sin(time + float(i)) * 0.2);
        }
        
        return lines * 0.08;
      }

      void main() {
        vec2 uv = gl_FragCoord.xy / u_res.xy;
        vec2 centered_uv = (uv - 0.5) * 2.0;
        centered_uv.x *= u_res.x / u_res.y;

        float time = u_time * 0.3;
        
        // Base gradient background
        vec3 color1 = vec3(0.05, 0.08, 0.12);  // Deep blue-black
        vec3 color2 = vec3(0.02, 0.04, 0.08);  // Darker blue-black
        vec3 base_color = mix(color1, color2, uv.y);
        
        // Add subtle noise texture
        float subtle_noise = noise(uv * 20.0 + time * 0.1) * 0.02;
        base_color += subtle_noise;

        // Elegant color accents
        vec3 accent1 = vec3(0.2, 0.8, 0.9);   // Soft cyan
        vec3 accent2 = vec3(0.6, 0.4, 0.9);   // Soft purple
        vec3 accent3 = vec3(0.3, 0.9, 0.6);   // Soft green

        // Add geometric patterns
        float geom = geometricPattern(centered_uv * 0.5, time);
        vec3 geom_color = accent1 * geom;

        // Add flowing lines
        float lines = flowingLines(centered_uv, time);
        vec3 line_color = mix(accent2, accent3, sin(time) * 0.5 + 0.5) * lines;

        // Subtle orbital motion
        vec2 orbit_center = vec2(sin(time * 0.4) * 0.3, cos(time * 0.6) * 0.2);
        float orbit_dist = length(centered_uv - orbit_center);
        float orbit = smoothstep(0.8, 0.4, orbit_dist) * 0.03;
        vec3 orbit_color = accent1 * orbit;

        // Combine all elements
        vec3 final_color = base_color + geom_color + line_color + orbit_color;

        // Soft vignette
        float vignette = 1.0 - length(centered_uv * 0.4);
        vignette = smoothstep(0.0, 1.0, vignette);
        final_color *= vignette;

        // Subtle brightness variation
        float brightness = 0.9 + sin(time * 1.2) * 0.05;
        final_color *= brightness;

        gl_FragColor = vec4(final_color, 1.0);
      }
    `;

    // Compile shader
    const compileShader = (type: number, source: string) => {
      const shader = gl.createShader(type);
      if (!shader) return null;

      gl.shaderSource(shader, source);
      gl.compileShader(shader);

      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.warn("Shader compilation error:", gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }

      return shader;
    };

    const vertexShader = compileShader(gl.VERTEX_SHADER, vertexShaderSource);
    const fragmentShader = compileShader(
      gl.FRAGMENT_SHADER,
      fragmentShaderSource
    );

    if (!vertexShader || !fragmentShader) return;

    // Create program
    const program = gl.createProgram();
    if (!program) return;

    gl.attachShader(program, vertexShader);
    gl.attachShader(program, fragmentShader);
    gl.linkProgram(program);

    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      console.warn("Program linking error:", gl.getProgramInfoLog(program));
      return;
    }

    gl.useProgram(program);

    // Create buffer with full-screen triangle
    const buffer = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);

    const triangle = new Float32Array([-1, -1, 3, -1, -1, 3]);

    gl.bufferData(gl.ARRAY_BUFFER, triangle, gl.STATIC_DRAW);

    const positionLocation = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(positionLocation);
    gl.vertexAttribPointer(positionLocation, 2, gl.FLOAT, false, 0, 0);

    // Get uniform locations
    const resolutionLocation = gl.getUniformLocation(program, "u_res");
    const timeLocation = gl.getUniformLocation(program, "u_time");

    // Animation loop
    const startTime = performance.now();

    const frame = (now: number) => {
      const time = (now - startTime) / 1000;

      gl.uniform2f(resolutionLocation, canvas.width, canvas.height);
      gl.uniform1f(timeLocation, time);
      gl.drawArrays(gl.TRIANGLES, 0, 3);

      animationRef.current = requestAnimationFrame(frame);
    };

    animationRef.current = requestAnimationFrame(frame);

    // Cleanup
    return () => {
      window.removeEventListener("resize", resize);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
      if (program) {
        gl.deleteProgram(program);
      }
      if (vertexShader) {
        gl.deleteShader(vertexShader);
      }
      if (fragmentShader) {
        gl.deleteShader(fragmentShader);
      }
      if (buffer) {
        gl.deleteBuffer(buffer);
      }
    };
  }, []);

  return (
    <div className="fixed inset-0 -z-10 pointer-events-none">
      <canvas ref={canvasRef} className="w-full h-full opacity-90" />
      {/* Subtle professional overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(51,153,255,0.03),transparent_50%),radial-gradient(circle_at_80%_80%,rgba(153,102,255,0.02),transparent_50%)]" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-zinc-950/20 to-zinc-950/60" />
      {/* Soft center focus */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_center,transparent_0%,rgba(0,0,0,0.2)_100%)]" />
    </div>
  );
};

export default WebGLBackground;
