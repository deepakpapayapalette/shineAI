// IMPORTANT: Replace this with your own Stability AI API key
// Create a .env file in the root directory with: STABILITY_API_KEY=your_api_key_here
const API_KEY = process.env.STABILITY_API_KEY;

export const generateImage = async (prompt: string): Promise<string> => {
  if (!API_KEY) {
    throw new Error("Cannot generate image: Stability AI API Key is missing. Please create a .env file in the root directory with STABILITY_API_KEY=your_api_key_here");
  }

  // Create FormData for multipart/form-data request
  const formData = new FormData();
  formData.append('prompt', prompt);
  formData.append('model', 'stable-image-core');
  formData.append('output_format', 'png');

  const response = await fetch(
    "https://api.stability.ai/v2beta/stable-image/generate/core",
    {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${API_KEY}`,
        "Accept": "image/*",
        // Don't set Content-Type header - browser will set it automatically with boundary for FormData
      },
      body: formData,
    }
  );

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Stability AI API error: ${response.status} ${response.statusText}. ${errorText}`);
  }

  // Check content type to determine response format
  const contentType = response.headers.get('content-type') || '';
  
  if (contentType.startsWith('image/')) {
    // Response is an image blob
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  } else if (contentType.includes('application/json')) {
    // Response is JSON (for base64 format)
    const result = await response.json();
    if (result?.image_base64) {
      return `data:image/png;base64,${result.image_base64}`;
    }
    throw new Error("Image generation failed: No image data in JSON response");
  } else {
    // Default: try to read as blob (image)
    const blob = await response.blob();
    return URL.createObjectURL(blob);
  }
};
