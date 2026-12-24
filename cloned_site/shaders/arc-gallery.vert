#version 300 es
in vec3 aPosition;
in vec2 aTexCoord;
in vec3 aNormal;

out vec2 vTexCoord;
out vec3 vWorldPos;
out vec3 vViewPos;

uniform mat4 uModelViewMatrix;
uniform mat4 uProjectionMatrix;
uniform mat3 uNormalMatrix;

// Curvature parameters - original shader would have specific values
const float uArcRadius = 3.0;
const float uArcBend = 0.8;
const int uPanelCount = 8;

void main() {
  // Calculate panel index from vertex ID
  int panelIndex = int(aPosition.z);
  float panelFloat = float(panelIndex);

  // Original geometry divides the plane into panels along X and Y
  // We use the panel index to position along the arc
  float angle = panelFloat * uArcBend * (3.14159 / float(uPanelCount - 1)) * 0.5;

  // Position on a curved arc in the XZ plane, Y is vertical
  float x = sin(angle) * uArcRadius;
  float z = cos(angle) * uArcRadius;

  // Original panel positioning - each panel has depth
  float panelDepth = 1.5;

  // Build the model matrix for this panel
  vec3 worldPos = vec3(x, aPosition.y, z);

  // Apply some perspective based on height for the parallax effect
  float perspectiveFactor = 1.0 + aPosition.y * 0.2;

  // Final position
  vec4 modelPos = vec4(worldPos * perspectiveFactor, 1.0);

  vTexCoord = aTexCoord;
  vWorldPos = worldPos;

  // Transform to view space for cursor/parallax calculations
  vViewPos = (uModelViewMatrix * modelPos).xyz;

  gl_Position = uProjectionMatrix * modelPos;
}
