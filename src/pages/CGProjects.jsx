import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import YouTubePreview from '../components/YouTubePreview';

function CGProjects() {
  const navigate = useNavigate();
  const [selectedFilter, setSelectedFilter] = useState('ALL');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getImageSrc = (project) => {
    if (project.img) return project.img;
    if (project.demoUrl) {
      return `https://s0.wp.com/mshots/v1/${encodeURIComponent(project.demoUrl)}?w=800&h=500`;
    }
    return null;
  };

  const FILTERS = [
    { key: 'ALL', label: 'All' },
    { key: 'SHADERS', label: 'Shaders & Rendering' },
    { key: 'SIMULATION', label: 'Simulation & Procedural' },
    { key: 'UE5', label: 'Unreal Engine & Tech Art' },
    { key: 'CPP', label: 'C++ Graphics Systems' },
    { key: 'ENVIRONMENTS', label: '3D Assets & Environments' },
    { key: 'WIP', label: 'WIP' },
  ];

  const matchesFilter = (project, filterKey) => {
    if (filterKey === 'ALL') return true;
    const category = (project.category || '').toUpperCase();
    const tags = (project.tags || []).map((t) => t.toUpperCase());

    switch (filterKey) {
      case 'SHADERS':
        return category === 'SHADERS' || tags.some((t) => ['GLSL', 'SHADERS', 'SHADERTOY', 'PBR', 'RAY MARCHING'].includes(t));
      case 'SIMULATION':
        return category === 'SIMULATION' || tags.some((t) => ['HOUDINI', 'VEX', 'SIMULATION', 'PROCEDURAL'].includes(t));
      case 'UE5':
        return category === 'UE5' || tags.some((t) => ['UE5', 'NIAGARA', 'HLSL', 'HISMS'].includes(t));
      case 'CPP':
        return category === 'CPP' || tags.some((t) => ['C++', 'OPENGL', 'RASTERIZATION', 'RAY TRACING'].includes(t));
      case 'ENVIRONMENTS':
        return category === 'ENVIRONMENTS' || tags.some((t) => ['3D MODELING', 'ENVIRONMENT', 'LIGHTING', 'TEXTURING'].includes(t));
      case 'WIP':
        return tags.includes('WIP');
      default:
        return true;
    }
  };

  const handleCardMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const svgPattern = `
    <svg xmlns='http://www.w3.org/2000/svg' width='100%' height='100%'>
    <rect fill='%23ffffff' width='24' height='24'/>
    <defs>
        <linearGradient id='a' x1='0' x2='0' y1='0' y2='1'>
        <stop offset='0' stop-color='%232d728f'/>
        <stop offset='1' stop-color='%23244F67'/>
        </linearGradient>
    </defs>
    <pattern id='b' width='18' height='15' patternUnits='userSpaceOnUse'>
        <circle fill='%23ffffff' cx='9' cy='9' r='9'/>
    </pattern>
    <rect width='100%' height='100%' fill='url(%23a)'/>
    <rect width='100%' height='100%' fill='url(%23b)' fill-opacity='0.04'/>
    </svg>
  `;
  const encodedDataUri = `url("data:image/svg+xml;utf8,${svgPattern.replace(/\n/g, '').replace(/\s+/g, ' ')}")`;

  const noiseSvg = `
    <svg xmlns='http://www.w3.org/2000/svg' width='160' height='160'>
      <filter id='n'>
        <feTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/>
      </filter>
      <rect width='100%' height='100%' filter='url(%23n)' opacity='1'/>
    </svg>
  `;
  const noiseDataUri = `url("data:image/svg+xml;utf8,${noiseSvg.replace(/\n/g, '').replace(/\s+/g, ' ')}")`;

  const projects = [
    // --- TIER 1: CORE C++ & GRAPHICS SYSTEMS ---
    {
      id: 3,
      title: "Monte Carlo Path Tracer",
      year: "'24",
      category: "CPP",
      description: "Physically-based Monte Carlo Path Tracer built from scratch in C++ and GLSL. Solves the rendering equation with global illumination, specular reflection/transmission, Cook-Torrance BSDFs, and Multiple Importance Sampling (MIS).",
      tags: ["C++", "GLSL", "RAY TRACING", "MIS", "PBR"],
      label: "PATH TRACER",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-full.jpg"
    },
    {
      id: 1,
      title: "SPH Fluid Simulation in Houdini",
      year: "'25",
      category: "SIMULATION",
      description: "Custom Smoothed Particle Hydrodynamics liquid simulator in Houdini using VEX wrangles. Implements pressure, viscosity, and surface tension models supporting 3K+ particles at 30 FPS.",
      tags: ["HOUDINI", "VEX", "SIMULATION", "C++"],
      label: "SPH FLUID SIM",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/168e6f10184f02302ad51bb1399ba68bc9acca85/src/assets/redsequence.jpg",
      artstationUrl: "https://www.artstation.com/artwork/AZG8vq",
    },
    {
      id: 17,
      title: "SPH Fluid Sim Port to UE5 (Niagara)",
      year: "'26",
      category: "UE5",
      description: "Porting my Houdini SPH fluid solver into Unreal Engine 5 using Niagara and Neighbor Grid3D, building on the earlier VEX solver.",
      tags: ["UE5", "NIAGARA", "SIMULATION", "WIP"],
      label: "UE5 SPH PORT",
      youtubeId: "E0-x42Q4xqc",
      artstationUrl: "https://www.artstation.com/artwork/Rqzlwy",
      img: null,
    },
    {
      id: 2,
      title: "Mini Minecraft Engine",
      year: "'24",
      category: "CPP",
      description: "Voxel game engine built in C++ and GLSL focusing on real-time rendering performance. Features procedural terrain generation across 4 biomes, multithreaded chunking, custom block texturing pipelines, and L-systems.",
      tags: ["C++", "GLSL", "OPENGL", "PROCEDURAL"],
      label: "MINI MINECRAFT",
      videoSrc: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/Mini%20Minecraft%20-%20Made%20with%20Clipchamp.mp4"
    },
    {
      id: 5,
      title: "GLSL Raymarcher & SDF Scene",
      year: "'24",
      category: "SHADERS",
      description: "Signed Distance Field (SDF) ray-marching engine in GLSL and C++. Supports infinite domain repetition, dynamic CSG geometry, Cook-Torrance BSDF, and approximated subsurface scattering.",
      tags: ["GLSL", "C++", "SDF", "RAY MARCHING"],
      label: "GLSL RAYMARCHER",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-sdfyoshi%20(1).jpg"
    },
    {
      id: 7,
      title: "Procedural Water Shader",
      year: "'26",
      category: "SHADERS",
      description: "Water shader on Shadertoy using multi-layered wave equations with golden-ratio phase shifts, ray-marched heightfield intersection, Horizon AO, and multi-sample Subsurface Scattering.",
      tags: ["GLSL", "SHADERTOY", "RAY MARCHING"],
      label: "WATER SHADER",
      videoSrc: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/wadasahder.mp4",
      artstationUrl: "https://www.artstation.com/artwork/wrDvwX"
    },
    {
      id: 18,
      title: "Procedural Water Shader Port to UE5",
      year: "'26",
      category: "UE5",
      description: "Adapting my Shadertoy water shader into Unreal Engine 5, translating wave equations, heightfield ray-marching, and look-dev trade-offs for real-time scenes.",
      tags: ["UE5", "HLSL", "SHADERS", "WIP"],
      label: "UE5 WATER SHADER",
      youtubeId: "UkW_FIxyl1g",
      img: null,
    },
    {
      id: 6,
      title: "PBR Material Pipeline",
      year: "'24",
      category: "SHADERS",
      description: "Physically-based material shading engine integrated into a custom path tracer. Implements complete texture attribute pipelines (albedo, roughness, metallic, normal mapping, AO).",
      tags: ["C++", "PBR", "SHADERS", "RAY TRACING"],
      label: "PBR MATERIALS",
      videoSrc: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/pbrrec.mp4"
    },
    {
      id: 16,
      title: "Procedural Erosion & Weathering System",
      year: "'26",
      category: "SIMULATION",
      description: "Houdini system prototyping noise-based weathering and surface erosion to simulate dust accumulation and natural weathering on 3D assets.",
      tags: ["HOUDINI", "VEX", "PROCEDURAL"],
      label: "PROCEDURAL EROSION",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/5b4e4f27a758f42e7e6a7e4be296d8ca987a6e70/src/assets/pig3.png",
      artstationUrl: "https://app.milanote.com/1X9rnD109ulCdD?p=qvqugbdR6DK"
    },
    {
      id: 14,
      title: "C++ Software Rasterizer",
      year: "'24",
      category: "CPP",
      description: "Built-from-scratch CPU software rasterization pipeline in C++. Implements core graphics stages including vertex processing, triangle clipping, attribute interpolation, and z-buffering.",
      tags: ["C++", "RASTERIZATION", "PIPELINE"],
      label: "SOFTWARE RASTERIZER",
      img: null
    },
    {
      id: 4,
      title: "CPU/GPU Ray Tracer",
      year: "'24",
      category: "CPP",
      description: "Custom ray tracing engine built from scratch in C++ and GLSL. Implements ray-object intersection mathematics, acceleration structures, and illumination models for image synthesis.",
      tags: ["C++", "GLSL", "RAY TRACING"],
      label: "RAY TRACER",
      img: null
    },

    // --- TIER 3: TECHNICAL ART & PROCEDURAL WORKFLOWS ---
    {
      id: 11,
      title: "Dragon Blood Tree Kit & UE5 HISMs",
      year: "'26",
      category: "UE5",
      description: "Procedural fractal tree generator in Blender integrated into Unreal Engine 5 using Hierarchical Instanced Static Meshes (HISMs) and multi-level LOD systems optimized for real-time rendering.",
      tags: ["UE5", "BLENDER", "PROCEDURAL", "HISMs", "WIP"],
      label: "DRAGON TREE KIT",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/treerev1.png",
      artstationUrl: "https://app.milanote.com/1X9rnD109ulCdD?p=qvqugbdR6DK"
    },
    {
      id: 9,
      title: "Houdini Procedural Landscape",
      year: "'26",
      category: "SIMULATION",
      description: "Large-scale forested terrain generation pipeline in Houdini. Uses heightfield operators for land shaping, intelligent point scattering for vegetation, and custom ambient lighting pipelines.",
      tags: ["HOUDINI", "PROCEDURAL", "ENVIRONMENT"],
      label: "PROCEDURAL TERRAIN",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-hillytreespostprocessed-min.webp"
    },
    {
      id: 13,
      title: "Mario Custom Shaders & Post-Processing",
      year: "'24",
      category: "SHADERS",
      description: "Shader suite featuring Blinn-Phong, procedural chrome, and MatCap materials, alongside full post-processing pipelines including Gaussian blur, bloom, and color filtering.",
      tags: ["GLSL", "SHADERS", "POST-PROCESSING"],
      label: "MARIO SHADERS",
      videoSrc: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/MarioShaders.mp4"
    },

    // --- TIER 4: 3D ASSETS & ENVIRONMENT STUDIES ---
    {
      id: 10,
      title: "Damascus Sword Asset",
      year: "'26",
      category: "ENVIRONMENTS",
      description: "Damascus steel 3D asset featuring interpolated noise texture maps for folded-steel patterns, paired with custom PBR material networks for leather, gold, and rope.",
      tags: ["BLENDER", "PBR", "3D MODELING"],
      label: "DAMASCUS SWORD",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-sword3.webp",
      artstationUrl: "https://www.artstation.com/artwork/RK1Lwe"
    },
    {
      id: 8,
      title: "Residential Environment Study",
      year: "'26",
      category: "ENVIRONMENTS",
      description: "Architectural study of a multi-story residential building based on photographic reference. Built in Blender with parameterized material networks for texture definition.",
      tags: ["BLENDER", "3D MODELING", "TEXTURING"],
      label: "RESIDENTIAL STUDY",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-shackwip-1.webp",
      artstationUrl: "https://www.artstation.com/artwork/vbkZKx"
    },
    {
      id: 12,
      title: "Pink Room Interior Environment",
      year: "'24",
      category: "ENVIRONMENTS",
      description: "Stylized architectural interior environment study. Focuses on color palette cohesion, dramatic lighting composition, and mood recreation based on photographic reference.",
      tags: ["3D MODELING", "LIGHTING", "ENVIRONMENT"],
      label: "PINK ROOM STUDY",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia-gelli-caiagellienvfinal.jpg"
    },
    {
      id: 15,
      title: "3D Subterranean Cave Scene",
      year: null,
      category: "ENVIRONMENTS",
      description: "Organic cave environment sculpted using noise-driven displacement maps and geometric deformation. Features material networks contrasting wet and dry stone surfaces.",
      tags: ["3D MODELING", "TEXTURING", "ENVIRONMENT"],
      label: "3D CAVE SCENE",
      img: "https://raw.githubusercontent.com/CaiaG/caiaWebsite/main/src/assets/caia_gelli_EV_01.jpg"
    },
  ];

  const filteredProjects = projects.filter((p) => matchesFilter(p, selectedFilter));

  const pageContainerStyle = {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 1.5rem',
  };

  const projectCardStyle = {
    padding: '1.25rem',
    borderRadius: '14px',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
    textAlign: 'left',
  };

  const techTagStyle = {
    backgroundColor: '#1e3158',
    color: '#fdf9d2',
    fontSize: '0.72rem',
    fontWeight: '700',
    padding: '0.2rem 0.55rem',
    borderRadius: '4px',
    letterSpacing: '0.04em',
    fontFamily: 'monospace',
  };

  const wipTagStyle = {
    backgroundColor: '#8B263E',
    color: '#fdf9d2',
    fontSize: '0.72rem',
    fontWeight: '800',
    padding: '0.2rem 0.55rem',
    borderRadius: '4px',
    letterSpacing: '0.05em',
    fontFamily: 'monospace',
  };

  const techPlaceholderBase = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '0.78rem',
    fontWeight: '700',
    letterSpacing: '0.16em',
    textTransform: 'uppercase',
    position: 'relative',
    overflow: 'hidden',
    background: 'radial-gradient(circle at 50% 35%, #264173 0%, #162442 75%)',
    color: '#7dd3fc',
  };

  const gridOverlayStyle = {
    position: 'absolute',
    inset: 0,
    backgroundImage: `linear-gradient(#ffffff0a 1px, transparent 1px), linear-gradient(90deg, #ffffff0a 1px, transparent 1px)`,
    backgroundSize: '20px 20px',
    pointerEvents: 'none',
  };

  return (
    <div>
      <style>{`
        body, html { 
          margin: 0; 
          background-image: ${encodedDataUri};
          background-attachment: fixed;
          background-size: cover;
          background-color: #2d728f; 
          font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }

        .cg-banner {
          background:
            radial-gradient(circle at 88% 20%, rgba(125, 211, 252, 0.16), transparent 45%),
            #2d728f;
          border-bottom: 3px solid #1e3158;
          position: relative;
          overflow: hidden;
        }

        

        .hud-corner {
          position: absolute;
          width: 18px;
          height: 18px;
          border-color: rgba(253, 249, 210, 0.45);
          border-style: solid;
          pointer-events: none;
          z-index: 2;
        }
        .hud-tl { top: 14px; left: 14px; border-width: 2px 0 0 2px; }
        .hud-tr { top: 14px; right: 14px; border-width: 2px 2px 0 0; }
        .hud-bl { bottom: 14px; left: 14px; border-width: 0 0 2px 2px; }
        .hud-br { bottom: 14px; right: 14px; border-width: 0 2px 2px 0; }

        .cg-content-shell {
          background-color: #fdf9d2ff;
          position: relative;
          min-height: 80vh;
          padding: 0 0 4rem 0;
        }

        .cg-noise-overlay {
          position: absolute;
          inset: 0;
          background-image: ${noiseDataUri};
          background-repeat: repeat;
          opacity: 0.03;
          pointer-events: none;
          z-index: 0;
        }

        .cg-sticky-filters {
          position: sticky;
          top: 0;
          z-index: 20;
          background: rgba(253, 249, 210, 0.9);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border-bottom: 1px solid rgba(30, 49, 88, 0.14);
          padding: 1rem 0;
          margin-bottom: 1.75rem;
        }

        .cg-card {
          position: relative;
          background: linear-gradient(165deg, #4399b1 0%, #348197 100%) !important;
          border: 1px solid rgba(253, 249, 210, 0.22) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.16) inset,
            0 12px 24px -10px rgba(15, 23, 42, 0.35) !important;
          border-radius: 14px;
          transition: transform 0.22s ease, box-shadow 0.22s ease, border-color 0.22s ease;
        }

        .cg-card::before {
          content: '';
          position: absolute;
          inset: 0;
          border-radius: inherit;
          pointer-events: none;
          opacity: 0;
          transition: opacity 0.25s ease;
          background: radial-gradient(
            320px circle at var(--mx, 50%) var(--my, 50%),
            rgba(253, 249, 210, 0.18),
            transparent 65%
          );
          z-index: 1;
        }

        .cg-card > * {
          position: relative;
          z-index: 2;
        }

        .cg-card:hover {
          transform: translateY(-4px) !important;
          box-shadow:
            0 1px 0 rgba(255, 255, 255, 0.24) inset,
            0 18px 34px -10px rgba(15, 23, 42, 0.42) !important;
          border-color: rgba(253, 249, 210, 0.55) !important;
        }

        .cg-card:hover::before {
          opacity: 1;
        }

        .cg-media {
          position: relative;
          width: 100%;
          aspect-ratio: 16 / 10;
          border-radius: 8px;
          overflow: hidden;
          margin-bottom: 1rem;
          background-color: #162442;
          border: 1px solid rgba(15, 23, 42, 0.28);
        }

        .cg-media img,
        .cg-media video {
          width: 100%;
          height: 100%;
          object-fit: cover;
          display: block;
          transition: transform 0.35s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .cg-card:hover .cg-media img,
        .cg-card:hover .cg-media video {
          transform: scale(1.03);
        }

        @keyframes gridIn {
          from { opacity: 0; transform: translateY(10px); }
          to   { opacity: 1; transform: translateY(0); }
        }

        .cg-grid-fade {
          animation: gridIn 0.28s cubic-bezier(0.22, 1, 0.36, 1);
        }

        .filter-pill {
          transition: background-color 0.16s ease, color 0.16s ease, transform 0.16s ease;
        }

        .filter-pill:hover:not(.filter-pill--active) {
          background-color: #ebe3a8 !important;
        }

        .cg-card:focus-visible,
        .filter-pill:focus-visible,
        .back-btn:focus-visible {
          outline: 2px solid #1e3158;
          outline-offset: 2px;
        }

        .back-btn {
          background-color: #1e3158;
          color: #fdf9d2;
          border: 1px solid #3B8EA5;
          padding: 0.5rem 1.25rem;
          border-radius: 8px;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.2s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
        }

        .back-btn:hover {
          background-color: #2d728f;
          transform: translateX(-3px);
        }

        @media (prefers-reduced-motion: reduce) {
          .cg-card,
          .cg-card::before,
          .cg-media img,
          .cg-media video,
          .filter-pill,
          .back-btn,
          .cg-grid-fade {
            transition: none !important;
            animation: none !important;
          }
          .cg-card:hover,
          .cg-card:hover .cg-media img,
          .cg-card:hover .cg-media video {
            transform: none !important;
          }
        }
      `}</style>

      <div style={{
        maxWidth: '1200px',
        margin: '2rem auto',
        borderRadius: '10px',
        overflow: 'clip',
        boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.45), 0 10px 20px -5px rgba(0, 0, 0, 0.3)',
        position: 'relative',
        isolation: 'isolate',
      }}>
        {/* Header Navigation Banner */}
        <div className="cg-banner" style={{ padding: '2.75rem 0 2.25rem 0' }}>
          <span className="hud-corner hud-tl" aria-hidden="true" />
          <span className="hud-corner hud-tr" aria-hidden="true" />
          <span className="hud-corner hud-bl" aria-hidden="true" />
          <span className="hud-corner hud-br" aria-hidden="true" />

          <div style={{ ...pageContainerStyle, position: 'relative', zIndex: 1, textAlign: 'left' }}>
            <button className="back-btn" onClick={() => navigate('/')}>
              ← Back to Main Portfolio
            </button>
            <h1 style={{ fontSize: '2.75rem', fontWeight: '800', margin: '1.25rem 0 0.5rem 0', color: '#fdf9d2', lineHeight: '1.1' }}>
              Computer Graphics Projects
            </h1>
            <p style={{ color: '#fdf9d2', fontSize: '1.05rem', margin: '0.75rem 0 0 0', opacity: 0.92, maxWidth: '720px', lineHeight: '1.5' }}>
              Real-time rendering engines, physically-based ray tracers, procedural environment systems, VEX fluid solvers, and custom GLSL shader pipelines.
            </p>
          </div>
        </div>

        {/* Projects Content Area */}
        <div className="cg-content-shell">
          <div className="cg-noise-overlay" aria-hidden="true" />

          {/* Sticky Frosted Filter Bar */}
          <div className="cg-sticky-filters">
            <div style={{ ...pageContainerStyle, display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center' }}>
              {FILTERS.map((filter) => {
                const active = selectedFilter === filter.key;
                return (
                  <button
                    key={filter.key}
                    type="button"
                    aria-pressed={active}
                    className={`filter-pill${active ? ' filter-pill--active' : ''}`}
                    onClick={() => setSelectedFilter(filter.key)}
                    style={{
                      backgroundColor: active ? '#1e3158' : '#fdf9d2',
                      color: active ? '#fdf9d2' : '#1e3158',
                      border: '1.5px solid #1e3158',
                      borderRadius: '999px',
                      padding: '0.4rem 0.9rem',
                      fontSize: '0.85rem',
                      fontWeight: '700',
                      fontFamily: 'monospace',
                      cursor: 'pointer',
                    }}
                  >
                    {filter.label}
                  </button>
                );
              })}

              <span
                style={{
                  marginLeft: 'auto',
                  fontSize: '0.85rem',
                  fontWeight: '600',
                  color: '#1e4d61',
                  fontFamily: 'monospace',
                }}
              >
                Showing {filteredProjects.length} of {projects.length}
              </span>
            </div>
          </div>

          <div style={{ ...pageContainerStyle, position: 'relative', zIndex: 1 }}>
            {filteredProjects.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '3rem 1rem', color: '#1e4d61' }}>
                <p style={{ marginBottom: '1rem', fontWeight: 600 }}>
                  No projects match this filter yet.
                </p>
                <button
                  type="button"
                  className="back-btn"
                  onClick={() => setSelectedFilter('ALL')}
                >
                  Show All Projects
                </button>
              </div>
            ) : (
              <div
                key={selectedFilter}
                className="cg-grid-fade"
                style={{
                  display: 'grid',
                  gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
                  gap: '1.5rem',
                }}
              >
                {filteredProjects.map((project) => (
                  <div
                    key={project.id}
                    className="cg-card"
                    style={{
                      ...projectCardStyle,
                      cursor: project.artstationUrl ? 'pointer' : 'default',
                    }}
                    onMouseMove={handleCardMouseMove}
                    onClick={
                      project.artstationUrl
                        ? () => window.open(project.artstationUrl, '_blank', 'noopener,noreferrer')
                        : undefined
                    }
                  >
                    <div
                      className="cg-media"
                      onClick={project.youtubeId ? (e) => e.stopPropagation() : undefined}
                    >
                      {project.youtubeId ? (
                        <YouTubePreview
                          videoId={project.youtubeId}
                          title={project.title}
                          thumbnail={project.img}
                          aspectRatio="16 / 10"
                        />
                      ) : project.videoSrc ? (
                        <video
                          src={project.videoSrc}
                          autoPlay
                          loop
                          muted
                          playsInline
                          preload="metadata"
                        />
                      ) : getImageSrc(project) ? (
                        <img
                          src={getImageSrc(project)}
                          alt={project.title}
                        />
                      ) : (
                        <div style={techPlaceholderBase}>
                          <div style={gridOverlayStyle}></div>
                          <div style={{ zIndex: 1, fontFamily: 'monospace', opacity: 0.9 }}>
                            {project.label}
                          </div>
                        </div>
                      )}
                    </div>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', gap: '0.5rem', marginBottom: '0.4rem' }}>
                      <h3 style={{ fontSize: '1.1rem', fontWeight: '700', margin: 0, color: '#0F172A', lineHeight: '1.25' }}>
                        {project.title}
                      </h3>
                      {project.year && (
                        <span style={{
                          fontSize: '0.78rem',
                          fontWeight: '700',
                          color: '#1e3158',
                          fontFamily: 'monospace',
                          background: 'rgba(30, 49, 88, 0.14)',
                          padding: '0.12rem 0.45rem',
                          borderRadius: '4px',
                          flexShrink: 0,
                        }}>
                          {project.year}
                        </span>
                      )}
                    </div>

                    <p style={{ fontSize: '0.92rem', color: '#111827', flexGrow: 1, lineHeight: '1.45', textAlign: 'left', margin: '0 0 1rem 0' }}>
                      {project.description}
                    </p>

                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <div style={{ display: 'flex', gap: '0.35rem', flexWrap: 'wrap' }}>
                        {project.tags.map((tag) => (
                          <span key={tag} style={tag === 'WIP' ? wipTagStyle : techTagStyle}>
                            {tag}
                          </span>
                        ))}
                      </div>

                      {project.artstationUrl && (
                        <a
                          href={project.artstationUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          style={{
                            fontSize: '0.78rem',
                            fontWeight: 700,
                            color: '#1e3158',
                            textDecoration: 'none',
                            fontFamily: 'monospace',
                          }}
                        >
                          {project.artstationUrl.includes('milanote') ? 'Board ↗' : 'ArtStation ↗'}
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default CGProjects;