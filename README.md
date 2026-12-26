# AMEEN Arduino Science Projects Studio

Android app built with Vite + Capacitor. The library contains 253 Arduino/electronics project guides across 23 categories, including robot cars, advanced robotics, and ESP32 AI assistant projects, including project requirements, pin-to-pin connection lists, starter sketches, working explanations and beginner electronics lessons.

## Project photographs
- Each project searches Wikimedia Commons for a real, openly licensed photograph using the project name and its sensor/module.
- The app displays the image source, creator, licence and source-page link under the photograph.
- Images are fetched on demand as project cards enter view, and cached on the device.
- If no matching Commons photo is found, the app uses a clearly identified Arduino Uno reference photograph rather than displaying an empty image panel.
- A photograph is a reference example, not a claim that the exact project has been physically assembled or tested.

## Connection diagrams
Every project has a separately generated SVG wiring diagram. It depicts an Arduino Uno board, the project's sensor/module, colour-coded connection wires, and labels for both ends of each connection. The diagram is generated from that project's connection list, not reused as an empty placeholder.

## Build APK
1. Open Actions in this repository.
2. Choose **Build Android APK**.
3. Tap **Run workflow** (or wait for the push-triggered build).
4. Open the successful workflow run and scroll to **Artifacts**.
5. Download `ameen-arduino-science-studio-apk`, extract the ZIP and install the APK.

## Safety and accuracy
Check the exact board and breakout pin labels, voltage, polarity and current requirements before powering. Motors, servos, relays and high-current devices need suitable drivers and external supplies. Join grounds where required. Never connect mains electricity to an Arduino or breadboard. Some entries are project concepts and starter sketches; verify and adapt them for the actual hardware before building.

## AI Image Connect
- Every project detail includes **Add / replace thumbnail with AI** and **Add / replace circuit diagram with AI**.
- The prompt is created from the selected project's title, parts list and exact connection list.
- Google Gemini and OpenAI image generation adapters can generate an image and save it to that project. The generated image is stored in the app's local IndexedDB on that device; it replaces the project's default thumbnail or circuit diagram.
- Provider API keys are stored in the browser's local storage on that device and sent directly to the provider. Do not use a shared device or commit API keys. Provider API usage may cost money. ChatGPT/Gemini consumer chat logins are not API keys.
- Claude can help refine the prompt, but the Claude API does not generate image files; choose an image-capable provider for automatic generation.
- The feature requires internet access and valid API access. Browser CORS, account permissions, model availability or billing limits may prevent a provider request.
