# Bastide Cards

A collection of custom dashboard cards for [Home Assistant](https://www.home-assistant.io/), installable through [HACS](https://hacs.xyz/).

All cards share one look, so they sit together naturally on a dashboard. Every card follows your dashboard theme (light or dark) and the language of your Home Assistant profile.

| Card | Type | What it shows |
| --- | --- | --- |
| [Climate](#climate-card) | `custom:bastide-climate-card` | Which heat source is running and why in winter, the air conditioning in summer. |
| [Presence](#presence-card) | `custom:bastide-presence-card` | The current presence mode in large type, one-tap mode buttons, outdoor temperature and season. |
| [Entities](#entities-card) | `custom:bastide-entities-card` | A titled list of devices with on/off switches. |
| [Agenda](#agenda-card) | `custom:bastide-agenda-card` | The next events of one or more calendars. |
| [Camera](#camera-card) | `custom:bastide-camera-card` | A camera image refreshed every few seconds, with related devices below it. |
| [Navigation](#navigation-card) | `custom:bastide-nav-card` | Tabs between dashboard views, at the bottom of the screen on phones. |
| [Media](#media-card) | `custom:bastide-media-card` | What a speaker is playing, with artwork, progress, playback and volume, and a switch between speakers. |
| [Weather](#weather-card) | `custom:bastide-weather-card` | The weather now, the next hours with the rain, the next days, and weather alerts. |
| [Heating check](#heating-check-card) | `custom:bastide-heating-card` | Is the heating automation doing its job? Outdoor temperature against the thresholds, heat source, rooms against their targets, and a checked log. |
| [Insulation](#insulation-card) | `custom:bastide-insulation-card` | How the home reacts to cold and heat, with the methods and their sources. |
| [Layers](#layers-card) | `custom:bastide-layers-card` | Your smart home layer by layer, live: what each thing relies on, and what a failure would take down. |
| [Clock](#clock-card) | `custom:bastide-clock-card` | The time, filling the screen of a wall display when nobody touches it. |

For a dark, game-HUD look across the whole dashboard, pair the cards with [Bastide Theme](https://github.com/Bolero27/bastide-theme).

## Installation

### HACS (recommended)

1. In HACS, open the menu (⋮) → **Custom repositories**.
2. Add `https://github.com/Bolero27/bastide-cards` with the type **Dashboard**.
3. Search for **Bastide Cards** in HACS and download it.
4. Reload your browser.

### Manual

1. Download `dist/bastide-cards.js` from the [latest release](https://github.com/Bolero27/bastide-cards/releases/latest).
2. Copy it to `/config/www/bastide-cards.js`.
3. In **Settings → Dashboards → ⋮ → Resources**, add `/local/bastide-cards.js` as a **JavaScript module**.
4. Reload your browser.

## Climate card

For homes with heat pumps, a boiler, or both. The card answers three questions at a glance:

- **What is running?** Heat pump, boiler, both, air conditioning, or nothing.
- **Why?** The outdoor temperature compared with your switch-over point: below it, the boiler takes over from the heat pumps. With two thresholds (for example boiler below 4 °C, heat pumps above 6 °C), the gauge shows the band in between, where the current source stays on.
- **How is each device doing?** Its mode, its target and the room temperature.

In summer, when the heat pumps are cooling, the switch-over gauge is hidden and the card shows the air conditioning instead.

Tap a device, the season, a threshold or the presence line to open its details, and change it there. Thresholds read from helpers show as chips under the gauge.

### Configuration

Everything can be set in the visual editor. In YAML:

```yaml
type: custom:bastide-climate-card
heat_pumps:
  - climate.living_room
  - climate.bedroom
boilers:
  - climate.boiler
outdoor_entity: sensor.outdoor_temperature
boiler_threshold_entity: input_number.boiler_threshold
heat_pump_threshold_entity: input_number.heat_pump_threshold
season_entity: input_select.season
presence_entity: input_select.presence
```

| Option | Default | Description |
| --- | --- | --- |
| `heat_pumps` | | Heat pumps: `climate`, `switch` or `input_boolean` entities. |
| `boilers` | | Boilers: same entity types. At least one heat pump or boiler is needed. |
| `outdoor_entity` | | Outdoor temperature sensor. Shows the gauge and the reason line. |
| `boiler_threshold_entity` | | Helper (`input_number`, `number` or `sensor`) holding the outdoor temperature below which the boiler takes over. |
| `heat_pump_threshold_entity` | | Helper holding the outdoor temperature above which the heat pumps take over again. Leave it out for a single threshold. |
| `switch_over` | `5` | Fixed switch-over temperature, used when no helper is set. |
| `season_entity` | | Shown as a chip next to the title (`input_select`, `select` or `sensor`). |
| `presence_entity` | | Shown at the bottom of the card. |
| `title` | `Heating & cooling` | Card title. The default title is translated. |
| `gauge_min` | `-10` | Lowest temperature on the gauge. |
| `gauge_max` | `25` | Highest temperature on the gauge. |
| `layout` | `rows` | `rows`: one line per device. `tiles`: one tile per heat pump with its room temperature and − / + buttons for the target, and a strip per boiler. `columns`: one tall column per heat pump, with a large temperature and the target between − and +. |
| `compact` | `false` | With `layout: columns`, shorter columns: "Target" moves between the buttons. |
| `summary` | `true` | `false` keeps only the devices: no title, status line, gauge or presence. With `layout: tiles` or `columns`, the card becomes a plain row of thermostats. |
| `central_mode_entity` | | A `select` holding the common mode of your thermostats, shown as a row of buttons. |
| `central_modes` | | Limit the buttons to these options of `central_mode_entity`. |
| `expand` | `false` | Tap a thermostat to see all its settings in large. See [Cards that open in large](#cards-that-open-in-large). |

Heat pumps and boilers can also be given as `{ entity, name }` to choose the name shown on the card.

### How the card decides what is running

- A **climate** entity counts as heating when its mode is `heat`, or `heat_cool` / `auto` while not cooling. It counts as cooling when its mode is `cool` or `dry`, or `heat_cool` / `auto` while cooling. A heat pump that has reached its target still counts as the heat source in use: its line then reads *Standby*.
- A **switch** or **input_boolean** counts as heating when it is on.
- Heating always wins over cooling. When the heat pumps and the boiler both heat, the card says so.

### Colours

The heat pumps take the blue accent and the boilers the orange one. To change only this card, set these variables in your theme:

```yaml
bastide-heat-pump-color: "#0277bd"
bastide-boiler-color: "#ef6c00"
```

## Presence card

Shows the current presence mode of an `input_select` (or `select`) in large type, with one button per mode. Tap a button to switch mode. The outdoor temperature and the season sit on the right.

```yaml
type: custom:bastide-presence-card
entity: input_select.presence
outdoor_entity: sensor.outdoor_temperature
season_entity: input_select.season
modes:
  Home:
    icon: mdi:home-heart
    color: orange
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | | The `input_select` or `select` holding the presence modes. |
| `title` | `Home` | Small label above the current mode. The default is translated. |
| `outdoor_entity` | | Outdoor temperature sensor. |
| `season_entity` | | Shown as a chip (`input_select`, `select` or `sensor`). |
| `modes` | | Per mode: `icon` and `color` (one of the accent names below). Common mode names get an icon automatically. |
| `layout` | `full` | `bar`: only the row of buttons, without the current mode in large type, the temperature and the season. |

## Entities card

A titled list of devices. Lights, switches, input booleans, fans and automations get an on/off switch; other entities show their state. Tap a row to open its details.

```yaml
type: custom:bastide-entities-card
title: Office
icon: mdi:desk
color: yellow
entities:
  - switch.computer
  - light.desk_lamp
  - entity: media_player.tv
    name: TV
```

| Option | Default | Description |
| --- | --- | --- |
| `title` | | Card title. |
| `icon` | `mdi:view-list` | Icon next to the title. |
| `color` | `orange` | Accent colour, one of the accent names below. |
| `entities` | | Entity IDs, or objects with `entity`, and optionally `name`, `icon` and `secondary`. |
| `layout` | `rows` | `tiles`: one large button per entity. A tap switches lights, switches and the like, and opens the details of other entities. Without a `title`, the tiles stand on the page without a frame. |
| `expand` | `false` | Tap a media player for its power and volume. See [Cards that open in large](#cards-that-open-in-large). |

## Agenda card

The next events of one or more calendars, with their day, time and place.

```yaml
type: custom:bastide-agenda-card
entities:
  - calendar.family
days: 7
max_events: 5
color: violet
```

| Option | Default | Description |
| --- | --- | --- |
| `entities` | | Calendar entities. |
| `title` | `Calendar` | Card title. The default is translated. |
| `days` | `7` | How many days ahead to look. |
| `max_events` | `5` | How many events to show. |
| `color` | `violet` | Accent colour. |
| `swipe_to_hide` | `false` | Swipe an event to the side to hide it. Hidden events are remembered in this browser only, until they end; a link under the list shows them again. Handy for a calendar of upcoming releases. |
| `compact` | `false` | No title and one line per event, without its place. |
| `expand` | `false` | Tap the card to see three weeks in large. See [Cards that open in large](#cards-that-open-in-large). |

## Camera card

A camera image, refreshed every 10 seconds (`refresh`), with an optional list of devices below it. Tap the image for the live stream.

```yaml
type: custom:bastide-camera-card
entity: camera.front_door
title: Security
name: Front door
color: pink
entities:
  - entity: input_boolean.security_mode
    name: Security mode
```

With `compact: true`, the title goes away and the image fills the height given to the card.

With `expand: true`, a tap shows the image in large, loaded again as soon as it has come, with the buttons of the camera next to it. See [Cards that open in large](#cards-that-open-in-large).

```yaml
type: custom:bastide-camera-card
entity: camera.front_door
expand: true
move_up: button.front_door_move_up
move_down: button.front_door_move_down
move_left: button.front_door_move_left
move_right: button.front_door_move_right
night_vision_entity: select.front_door_night_vision
privacy_entity: switch.front_door_privacy
```

| Option | Description |
| --- | --- |
| `move_up`, `move_down`, `move_left`, `move_right` | The `button` entities that turn the camera. |
| `night_vision_entity` | A `select` holding the night vision settings, shown as a row of buttons. |
| `privacy_entity` | A `switch` that hides the image. While it is on, the card shows "Image hidden" in place of the picture. |
| `expand_minutes` | Minutes without a touch before the large image closes by itself, `1` by default. `0`: it stays open. |

## Navigation card

Tabs to move between the views of a dashboard. With `mobile: bottom`, the tabs sit at the bottom of the screen on phones.

```yaml
type: custom:bastide-nav-card
mobile: bottom
items:
  - label: Home
    icon: mdi:home
    path: /my-dashboard/home
    color: orange
  - label: Heating
    icon: mdi:thermometer
    path: /my-dashboard/heating
    color: orange
```

With `layout: buttons`, the views are large buttons on the right, for a wall display.

## Clock card

The time, in the time zone of your Home Assistant. On a wall tablet or a smart display, it can also act as a screensaver: after a few minutes without a touch, the time and date fill the screen; a tap brings the dashboard back.

```yaml
type: custom:bastide-clock-card
screensaver: 5
screensaver_path: /my-dashboard/home
screensaver_users:
  - 0123456789abcdef0123456789abcdef
screensaver_dim:
  entity: input_select.presence
  states:
    - Away
  text: Tap the screen when you are back
```

| Option | Default | Description |
| --- | --- | --- |
| `screensaver` | | Minutes without a touch before the time fills the screen. Leave it out for a plain clock. |
| `screensaver_path` | | View to come back to. When the clock is tapped within a minute, the page stays as it was. |
| `screensaver_users` | everyone | IDs of the users who get the screensaver and `full_screen`, for example only the one of the wall display. An ID is shown on the user's page in the settings. |
| `screensaver_dim` | | An entity and the states during which the clock is turned down, for example when nobody is home. See below. |
| `screensaver_pause` | | An entity and the states during which the dashboard stays on screen, for example when nobody is home. |
| `layout` | `time` | `bar`: the time in large type on the left, the day and date next to it, then the outdoor temperature and the season, or the weather. |
| `outdoor_entity` | | Outdoor temperature sensor, for the bar. |
| `season_entity` | | Season, for the bar (`input_select`, `select` or `sensor`). |
| `weather_entity` | | A `weather` entity, for the bar: icon, temperature, condition and range of the day, in place of the outdoor temperature and the season. The temperature comes from `outdoor_entity` when it is set. |
| `alert_entity` | | Weather alert, next to the weather. See the [weather card](#weather-card). |
| `full_screen` | `false` | Hides the menu and the top bar of Home Assistant as long as the card is on the page. See [Wall displays](#wall-displays). |

`screensaver_dim` takes these settings:

| Setting | Default | Description |
| --- | --- | --- |
| `entity`, `states` | | The entity to watch, and the states that turn the clock down. |
| `brightness` | `20` | Brightness of the digits, in percent. The background is always black. |
| `after` | `1` | Minutes without a touch before the clock comes back, in place of `screensaver`. |
| `text` | | A line at the bottom of the screen. |

A tap on the dimmed clock always opens `screensaver_path`, which can then show what is useful on the way in, such as a button that sets the house back to "home". Dark pixels make a screen more discreet, but they only save power on an OLED screen: on an LCD screen, lower the brightness of the device itself.

Once the card has been shown, the screensaver works on every page of Home Assistant until the page is reloaded. Touches inside an embedded web page (an `iframe` card) are not seen by Home Assistant: the clock can come up there while you are reading, a tap brings the page back.

## Wall displays

On a tablet or a smart display that always shows the same view, the menu and the top bar of Home Assistant take a good part of the screen. `full_screen: true` on the [clock card](#clock-card) hides both while that view is open, and tightens the margins. They come back on every other view, and while the dashboard is being edited. List the user of the wall display in `screensaver_users` to keep them for everyone else, and add a navigation card so that there is a way out.

This view fits a 1280 × 800 screen without scrolling. It is a *sections* view with `max_columns: 3` and one section across the three columns, so a full row is 36 columns wide:

```yaml
type: sections
max_columns: 3
sections:
  - type: grid
    column_span: 3
    cards:
      - type: custom:bastide-clock-card
        layout: bar
        full_screen: true
        screensaver: 5
        screensaver_users:
          - 0123456789abcdef0123456789abcdef
        weather_entity: weather.home
        scale: 1.4
        grid_options: { columns: 24, rows: auto }
      - type: custom:bastide-nav-card
        layout: buttons
        items:
          - label: All
            icon: mdi:view-dashboard
            path: /my-dashboard/home
            color: teal
        scale: 1.4
        grid_options: { columns: 12, rows: auto }
      - type: custom:bastide-presence-card
        layout: bar
        entity: input_select.presence
        scale: 1.4
        grid_options: { columns: full, rows: auto }
      - type: custom:bastide-climate-card
        layout: columns
        compact: true
        summary: false
        heat_pumps:
          - climate.living_room
          - climate.bedroom
          - climate.office
        scale: 1.4
        grid_options: { columns: 22, rows: 4 }
      - type: custom:bastide-camera-card
        compact: true
        entity: camera.front_door
        scale: 1.4
        grid_options: { columns: 14, rows: 4 }
      - type: custom:bastide-weather-card
        compact: true
        entity: weather.home
        scale: 1.4
        grid_options: { columns: 11, rows: 4 }
      - type: custom:bastide-media-card
        compact: true
        entity: media_player.living_room_speaker
        browse_path: /music-app
        scale: 1.4
        grid_options: { columns: 11, rows: 4 }
      - type: custom:bastide-agenda-card
        compact: true
        max_events: 3
        entities:
          - calendar.family
        scale: 1.4
        grid_options: { columns: 14, rows: 2 }
      - type: custom:bastide-entities-card
        layout: tiles
        entities:
          - light.living_room
          - switch.heater
          - media_player.tv
        scale: 1.4
        grid_options: { columns: 14, rows: 2 }
```

`layout: columns`, `layout: tiles` of the entities card and the `compact` cards fill the number of `rows` they are given.

Add `expand: true` to the cards to keep this view simple and still have every setting one tap away: see the next section.

`full_screen` relies on the page structure of Home Assistant, checked with version 2026.12. If a later version changes it, the menu simply stays visible.

## Cards that open in large

With `expand: true`, a tap on a card opens it in large over the cards around it, with everything it can do. A coloured triangle in its corner tells that it opens. The buttons of the card itself, such as − / + or play, still act at once.

```yaml
type: custom:bastide-climate-card
layout: columns
heat_pumps:
  - climate.living_room
  - climate.bedroom
expand: true
```

| Card | In large |
| --- | --- |
| [Climate](#climate-card) | One thermostat at a time: target, presets with their temperature, modes, fan speed, swing, and the last 24 hours. |
| [Weather](#weather-card) | The next 24 hours with the rain, seven days, wind, gusts, humidity, pressure, and the current alerts by name. |
| [Media](#media-card) | Artwork, next track, position, shuffle, repeat, volume, speakers, and all the `shortcuts`. |
| [Camera](#camera-card) | The image in large, with the buttons to turn the camera, the night vision and the privacy mode. |
| [Agenda](#agenda-card) | Three weeks, from the start of this one. |
| [Entities](#entities-card) | Media players only: power, mute and volume, in a small panel. |

Only what the device supports is shown. The panel closes with its "Close" button, a tap next to it, the Escape key, or by itself after a minute without a touch. On a phone it takes the whole screen.

`expand_minutes` changes that minute, on any of these cards. With `0`, the panel stays open until someone closes it, which suits a camera:

```yaml
type: custom:bastide-camera-card
entity: camera.front_door
expand: true
expand_minutes: 0
```

While a panel is open, the screensaver of the [clock card](#clock-card) waits, unless `screensaver_dim` has turned the clock down.

When the weather is in the bar of the [clock card](#clock-card), a tap on it opens the weather card of the same page, if that one has `expand: true`.

## Media card

What a speaker or any `media_player` is playing: artwork, title, artist and album, a progress bar that moves every second, previous / play-pause / next, and a ten-step volume bar (tap a step to jump to it). Buttons only appear when the player supports them. Tap the artwork for the player's details.

With several speakers in `players`, buttons switch between them. Until one is picked, the card shows the speaker that is playing.

```yaml
type: custom:bastide-media-card
entity: media_player.kitchen_speaker
players:
  - media_player.living_room_speaker
title: Music
color: violet
browse_path: /music-app
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | — | Main media player. |
| `players` | — | Other speakers to switch between (optional). |
| `title` | — | Card title. |
| `color` | `violet` | Accent colour. |
| `browse_path` | — | A path starting with `/` (for example the panel of your music app). Adds a "Choose music" button. |
| `compact` | `false` | No title, and as tall as the place given in the dashboard. See below. |
| `shortcuts` | — | Music to start in one tap, in the compact card. |
| `expand` | `false` | Tap the card to see everything in large, with all the shortcuts. See [Cards that open in large](#cards-that-open-in-large). |

Speakers can also be given as `{ entity, name, icon }`. List the main one again in `players` to give it a short name too.

A speaker with a screen that shows a Home Assistant dashboard, sent by DashCast, counts as a speaker with nothing playing.

### Compact card

For a [wall display](#wall-displays). While music plays, the card shows the track, the buttons and the volume. Otherwise it shows the speakers, to choose where to listen, and the shortcuts. The list button switches from one to the other.

```yaml
type: custom:bastide-media-card
compact: true
entity: media_player.living_room_speaker
players:
  - entity: media_player.living_room_speaker
    name: Living room
    icon: mdi:speaker
  - entity: media_player.kitchen_display
    name: Kitchen
    icon: mdi:tablet
shortcuts:
  - name: Radio
    icon: mdi:radio
    media_id: library://radio/1
    media_type: radio
  - name: Evening
    icon: mdi:weather-night
    media_id: library://playlist/12
    media_type: playlist
browse_path: /music-app
```

A shortcut sends its `media_id` and `media_type` (default `music`) to the chosen speaker with the `media_player.play_media` action: use the identifiers your music app expects. With a `path` starting with `/` instead, it opens a page. `browse_path` adds a last shortcut, "Choose". A card of four grid rows has room for four shortcuts in all.

After five minutes without music, the card forgets the chosen speaker and goes back to the one that is playing, or to the main one.

## Weather card

The weather of any `weather` entity: the conditions now with the range of the day and the wind, five columns for the next hours, two hours apart, and the next five days. The rain under each hour is what falls until the next column; when the weather service only gives a chance of rain, the card shows that instead. Rows appear when the entity has hourly or daily forecasts, and stay up to date by themselves.

```yaml
type: custom:bastide-weather-card
entity: weather.home
alert_entity: sensor.weather_alert
```

| Option | Default | Description |
| --- | --- | --- |
| `entity` | | A `weather` entity. |
| `alert_entity` | | Weather alert: a sensor whose state is `green`, `yellow`, `orange` or `red` (also in French), or a binary sensor. Shown only during an alert; tap it for the details. |
| `title` | `Weather` | Card title. The default title is translated. |
| `color` | `blue` | Accent colour. |
| `compact` | `false` | Only the next hours and days, as tall as the place given in the dashboard. Goes well with `weather_entity` on the [clock card](#clock-card). |
| `expand` | `false` | Tap the card to see the next 24 hours, seven days and the details in large. See [Cards that open in large](#cards-that-open-in-large). |

## Heating check card

Checks that the heating automation behaves as intended, over 24 hours, 48 hours or 7 days:

- key figures: mean outdoor temperature, hours on the heat pump and on the boiler, switch-overs and how many need a look;
- the outdoor temperature against the switch-over thresholds, with the heat source and the presence mode underneath;
- one small chart per room: temperature, target and heating periods, with a verdict;
- a log of what happened, where each switch-over is checked against the outdoor temperature and the thresholds at that moment.

```yaml
type: custom:bastide-heating-card
outdoor_entity: sensor.outdoor_temperature
boiler_threshold_entity: input_number.boiler_threshold
heat_pump_threshold_entity: input_number.heat_pump_threshold
heat_pump_mode_entity: select.thermostats_mode
boiler_entity: climate.boiler
presence_entity: input_select.presence
rooms:
  - entity: climate.living_room
    name: Living room
```

The heat pumps count as running when `heat_pump_mode_entity` is in `heat_pump_heat_states` (default `Heat only`) and a room thermostat is heating. The card reads the Home Assistant history every 5 minutes.

## Insulation card

How the home reacts to cold and heat, from the long-term statistics Home Assistant already keeps:

- **winter**: energy signature (heat delivered per day against the mean outdoor temperature, with the losses in W/K and the balance temperature) and the time constant of each room (how fast it cools at night with the heating off);
- **summer**: damping and time lag on the hottest day with the air conditioning off, and overheating hours per room;
- the method, sources and limits of each indicator.

```yaml
type: custom:bastide-insulation-card
outdoor_entity: sensor.outdoor_temperature
heat_pump_scop: 4.1
boiler_hours_entity: sensor.boiler_burner_hours
boiler_power_kw: 12
rooms:
  - name: Living room
    kind: living
    temperature: sensor.living_room_temperature
    heating_energy: sensor.living_room_heat_pump_heating_energy
    cooling_energy: sensor.living_room_heat_pump_cooling_energy
```

| Option | Description |
| --- | --- |
| `rooms[].kind` | `living` (adaptive comfort limit, 9 am–10 pm) or `bedroom` (26 °C at night). |
| `rooms[].summer_temperature` | Another temperature sensor for the summer, if it has a longer history. |
| `heat_pump_scop` | Turns the heat pumps' electricity into heat. |
| `boiler_hours_entity`, `boiler_power_kw` | Burner hours per day and boiler power, to count boiler days. Without the power, boiler days are left out. |
| `summer_outdoor_entity` | Another outdoor sensor for the summer. Avoid a heat pump's outdoor unit sensor: it warms up while running. |

These indicators compare rooms and years and show where to look first; they are not a diagnosis. Each one shows how many days or nights it rests on.

## Layers card

Shows how your smart home holds together, from what you touch (at the top) down to the hardware (at the bottom).

- **How it works**: tap an item and everything behind it lights up, layer by layer.
- **Simulate a failure**: tap an item to make it fail. The failure climbs the layers, and the card lists what stops working, what still works less well, and why.
- **Live**: items show their value or on/off state. When something really fails, the card names the cause, since when, what it affects and what to try.
- **Honest**: items without any working sensor are dotted and listed as not monitored, the most important first. The card only says "All good" when it can check everything.
- **Startup**: while Home Assistant starts, the card says so instead of announcing failures that are not real.
- **Up to date**: devices that Home Assistant knows about and that are missing from the card are listed, so the map does not go stale.

The layers are described in YAML. A small example:

```yaml
type: custom:bastide-layers-card
title: My home
visible_layers: 1
layers:
  - name: At home
    note: What you touch
    color: teal
    groups:
      - name: Living room
        items:
          - id: lamp
            name: Ceiling lamp
            entity: light.living_room
            helped_by: [zigbee]
            without: The wall switch still works.
          - id: thermometer
            name: Thermometer
            entity: sensor.living_room_temperature
            needs: [zigbee]
  - name: Links
    color: blue
    groups:
      - items:
          - id: zigbee
            name: Zigbee
            health: binary_sensor.zigbee_connection
            fix:
              - Restart the Zigbee add-on.
              - Unplug the stick, wait ten seconds, plug it back in.
            needs: [server, stick]
  - name: Hardware
    color: steel
    groups:
      - items:
          - id: server
            name: Server
            entity: sensor.server_disk_usage
            health:
              - entity: sensor.server_disk_usage
                above: 85
                level: warn
          - id: stick
            name: Zigbee stick
            needs: [server]
```

| Option | Default | Description |
| --- | --- | --- |
| `layers` | | The layers, from top to bottom. Each has a `name`, an optional `note`, a `color` and `groups`. A group has an optional `name` and `items`. |
| `title` | Translated | Card title. |
| `visible_layers` | `1` | How many layers, from the top, are detailed in a simulated failure. The others are summed up in one line. |
| `check_devices` | `true` | List the devices missing from the card. |
| `ignore_devices` | | Device names to leave out of that list. `*` matches anything, for example `Backup*`. |

Options of an item:

| Option | Description |
| --- | --- |
| `id` | Short name used by `needs` and `helped_by`. |
| `name`, `short` | Full name, and a shorter one for the map. |
| `about` | What it is for. |
| `needs` | Items it cannot work without. If one fails, this one stops. |
| `helped_by` | Items it works better with. If one fails, this one still works, less well. |
| `without` | What still works in that case. One text, or one per failed item: `{ internet: "Works at home only." }`. |
| `entity` | Its entity. Gives the value or the on/off state, and counts as a failure when it is unavailable (media players and people excepted). |
| `value` | Another entity to show next to the name, or `false` for none. |
| `health` | Entities that tell whether it works. Binary sensors follow their device class (a *problem* that is on, a *connectivity* that is off). Otherwise use `state`, `above` or `below`. `level: warn` only raises a warning. `false` means there is nothing to monitor: the entity is ignored and the item is not listed as not monitored. |
| `update` | Update entities. An arrow shows when one is available. |
| `fix` | What to do when it fails: one text, or a list of steps. |
| `doc` | Where it is documented: a web address, or just a file name. |
| `watch` | A weak point to keep in mind, listed on the card. |
| `address`, `link` | Shown in its details. |
| `covers` | Names of other devices this item stands for, so they are not listed as missing. |

## Style

Every card is built from the same pieces: a header with a round icon, a headline with a coloured dot, a list of tappable rows, a footer line, chips for values you can tap to change (a season, a threshold) and on/off switches. Text colours, dividers, the card background and the font come from your Home Assistant theme.

Eight accent colours are shared by the whole pack: `orange`, `blue`, `pink`, `violet`, `teal`, `yellow`, `green` and `steel`. A theme can override any of them for all cards at once:

```yaml
bastide-blue: "#0277bd"
bastide-orange: "#ef6c00"
```

### Larger cards for a wall display

Every card accepts `scale`, to be read from across the room on a wall tablet or a smart display: `scale: 1.4` draws it 1.4 times larger, text, icons and buttons included. It takes a number from 0.5 to 3.

```yaml
type: custom:bastide-presence-card
entity: input_select.presence
scale: 1.4
```

To enlarge all the cards at once, set `bastide-scale: 1.4` in the theme instead. The navigation bar at the bottom of a phone keeps its size.

### HUD look

When the theme sets `bastide-style: hud` (as [Bastide Theme](https://github.com/Bolero27/bastide-theme) does), every card switches to a game-HUD look: bevelled corners, titles as slanted coloured tabs, slanted buttons and chips, a segmented temperature gauge. The cards then load the theme's fonts (Barlow and Barlow Condensed) from Google Fonts; set `bastide-fonts: none` in the theme to skip that request.

The HUD look is animated: cards slide in, the active presence mode pulses, its name glitches when it changes, fans turn and flames flicker while heating, the current gauge cell blinks, a light sweeps across the cards, and buttons lift on hover. Set `bastide-fx: none` in the theme to turn the animations off. They also stop when the device asks for reduced motion.

## Languages

| Language | Status |
| --- | --- |
| English | Supported |
| French | Supported |

Any other language falls back to English. Numbers follow the number format of your Home Assistant profile.

## License

[MIT](LICENSE)
