#version 300 es
precision highp float;

in vec2 vTexCoord;
in vec3 vWorldPos;
in vec3 vViewPos;

out vec4 fragColor;

// Textures - these will be set by the JS
uniform sampler2D uBaseTexture;
uniform sampler2D uAccentTexture;

// Original shader parameters
const float uHoverRadius = 2.5;
const float uHighlightStrength = 0.7;
const vec3 uBackgroundColor = vec3(0.95, 0.95, 0.95);
const vec3 uAccentColor = vec3(0.902, 0.212, 0.204); // ember red

// Cursor position in view space - set by JS
uniform vec2 uCursorPos;

void main() {
  // Sample base texture
  vec4 baseTex = texture(uBaseTexture, vTexCoord);

  // Calculate distance from cursor in view space
  vec2 cursorToFrag = vViewPos.xy - uCursorPos;
  float cursorDist = length(cursorToFrag);

  // Highlight panel under cursor - original effect
  float hover = smoothstep(uHoverRadius, uHoverRadius - 0.5, cursorDist) * uHighlightStrength;

  // Apply texture color with hover highlight
  vec3 finalColor = baseTex.rgb * (1.0 + hover) + uBackgroundColor * hover;

  // Add accent color if this panel should have it (original design)
  // In the original, certain panels or the active one has the accent
  float accentFactor = 0.0;
  // Simple pattern - every other panel or based on index
  // In a real implementation, this would come from a uniform

  // Fade out panels at the ends of the arc
  float angle = atan(vWorldPos.z, vWorldPos.x);
  float endFade = 1.0 - smoothstep(0.0, 0.5, abs(angle - 3.14159 / 4.0)) * 0.3;

  finalColor = mix(finalColor, uBackgroundColor, endFade * 0.2);

  // Add slight emboss/parallax based on Y position
  float parallax = vWorldPos.y * 0.05;
  finalColor += vec3(parallax, parallax * 0.5, 0.0);

  fragColor = vec4(finalColor, baseTex.a);
}
