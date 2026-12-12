# Changelog: design system 2food

Version hiện hành: `0.2.0` (chưa phát hành library Figma cùng số; xem Open Questions của [ds-profile.md](ds-profile.md)).

## 0.2.0 · 2026-12-12

### Added

- Tầng Primitive: 8 họ màu, sinh từ [ds-profile.md](ds-profile.md) bằng `scripts/build-primitive.py`.
- Mode Dark cho token màu (`[data-theme="dark"]`).
- Component Text field (`text-field`), kèm 6 component token `--ds-text-field-*`.
- Manifest máy đọc: `_generated/tokens.json`, `_generated/components.json`.
- Dòng `Status` trong mọi spec; mọi component đang `beta`.
- `examples.html` cho mọi component (mục Examples của conventions).
- State, phần con còn thiếu so với spec: card (interactive focus, pressed; media giữ chỗ), chip (`__trailing-icon`), checkbox (indeterminate + disabled, error), text field (`.is-readonly`), list item (focus cấp hàng), menu và snackbar (focus ring), dialog (`__close`, `__confirm`, `__result*`), bottom action bar (`__summary-icon`), map (`__pin-icon`, `__marker-icon`, `.is-pressed`, tham số `--ds-map-marker-x/y`), photo upload (state của `__remove`), skeleton (`.is-reduced-motion`).
- 8 component token: `--ds-rating-star-size`, `--ds-rating-star-size-sm`, `--ds-skeleton-block-height`, `--ds-skeleton-shimmer-duration`, `--ds-card-media-aspect-ratio`, `--ds-dialog-result-icon-size`, `--ds-bottom-action-bar-total-skeleton-width`, `--ds-progress-circular-stroke-small`.
- Core tách khỏi sản phẩm: Primitive là bảng Tailwind (22 họ × 11 bậc); thêm tầng Theme của sản phẩm (`design/product/theme.css`, token `--ds-theme-<vai màu>-<bậc>`); Semantic trỏ về Theme. Màu mọi role đổi theo bảng mới.
- Rule xếp 5 tầng: `layer-rules.md`.
- Quantity stepper, Progress stepper, Photo upload, Map vào core. Bottom action bar vào core, bỏ phần giỏ và tổng tiền: `--summary` đổi thành `--floating`; `__total*`, `__summary*`, `__count` chuyển sang Order summary của sản phẩm (`.ds-order-summary__*`). Bỏ token `--ds-bottom-action-bar-total-skeleton-width`.
- Dialog `__icon` có `status`; list item selected + error; skeleton nhận `--ds-skeleton-width/height`; map tracking nhiều marker.
- 8 component token thay số cứng của carousel (`--ds-carousel-item-width-card`, `-item-width-category`, `-category-icon-size`) và empty state (`--ds-empty-state-media-size`, `-icon-size`, `-illustration-width`, `-illustration-height`, `-text-max-width`).
- Tên trục trong Properties đổi sang ASCII: checkbox `error` → `status`, tabs `icon` → `hasIcon`, icon button `size=default` → `medium`, card "Phần con" → `parts`, chip "Nhóm" → `group`.
- Bảng Tokens của mọi spec liệt kê đủ token CSS đang dùng.

### Changed

- Token màu Semantic trỏ về Primitive thay cho mã hex. Màu brand đổi theo seed trong `ds-profile.md`.
- Tên state theo 6 loại trục ([conventions.md](conventions.md) mục Naming). Breaking, hướng dẫn chuyển:

| Cũ | Mới |
|---|---|
| `state=enabled` | `state=default` |
| `state=hovered` · `.is-hovered` | `state=hover` · `.is-hover` |
| `state=focused` · `.is-focused` | `state=focus` · `.is-focus` |
| `state=error` | `status=error` (class `.is-error` giữ nguyên) |
| `state=disabled`, `selected`, `loading` | cờ boolean `disabled`, `selected`, `loading` (class giữ nguyên) |

  Tên cũ đã gỡ ngay trong version này; chưa có code sản phẩm nào dùng.
- Màn dùng Text field: `.text-field` → `.ds-text-field`, `.error` → `.is-error`, `.support` → `.ds-text-field__supporting`.

### Deprecated

- Không có.

### Removed

- 5 component nghiệp vụ rời design system sang [Snowflake](../snowflake/README.md): `quantity-stepper`, `progress-stepper`, `photo-upload`, `map`, `bottom-action-bar`. Class và `data-ds` không đổi; chỉ đổi đường dẫn file CSS.

## 0.1.0 · 2026-11-28

### Added

- Token `--ds-*` trên nền Material 3; 29 component có spec và CSS.

### Changed

- Không có.

### Deprecated

- Không có.

### Removed

- Không có.
