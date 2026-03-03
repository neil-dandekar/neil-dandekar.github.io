# Liquid Glass Properties Reference

This document explains the Liquid Glass controls used in `app/src/pages/LiquidGlassLabPage.tsx`.

## Position + Size

### `center x`

- Horizontal center position of the glass container in pixels.
- Higher value moves it right.

### `center y`

- Vertical center position of the glass container in pixels.
- Higher value moves it down.

### `width`

- Container width in pixels.
- Affects the glass body and interactive deformation area.

### `height`

- Container height in pixels.
- Also affects how quickly deformation appears near edges.

### `corner radius`

- Corner roundness in pixels.
- `0` is square, larger values are more pill-like.

## Rendering Mode

### `mode`

Controls which displacement style the library uses:

- `standard`
    - Balanced default behavior.
    - Best starting point.
- `polar`
    - More radial/curved distortion profile.
    - Can feel more stylized.
- `prominent`
    - Stronger, more obvious deformation.
    - Good when effect visibility is too subtle.
- `shader`
    - Runtime shader-generated map.
    - Can look best in some cases but is typically less stable/heavier.

## Optical/Distortion Controls

### `displacement`

- Refraction intensity.
- Lower values are calmer; higher values bend background more.

### `blur amount`

- Frostiness level of the glass.
- Higher = stronger blur.

### `saturation`

- Color saturation applied through the glass layer.
- Higher = more vivid background colors.

### `aberration`

- Chromatic edge splitting amount.
- Higher = stronger RGB fringing around edges.

### `elasticity`

- Amount of shape response to pointer movement.
- Higher = more stretch/wobble.

## Theme/Lighting

### `over light background`

- Switches the library’s light-surface behavior.
- Use `true` when container sits on bright backgrounds.
- Use `false` on darker backgrounds.

## Background Presets in Lab

These are not Liquid Glass props directly, but help with tuning:

- `debug grid`: highest contrast for alignment/debugging.
- `vanta animation`: moving background for real-world interaction checks.
- `flat dark`: neutral grayscale dark.
- `flat light`: neutral light.
- `flat blue`: colored static background.

## Practical Tuning Order

1. Set `width`, `height`, `corner radius`.
2. Choose `mode`.
3. Tune `displacement` and `blur amount`.
4. Adjust `aberration` and `saturation`.
5. Fine-tune `elasticity`.
6. Verify with both `flat light` and `flat dark` backgrounds.
