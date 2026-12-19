/*
 * Bastide Cards: custom dashboard cards for Home Assistant.
 * https://github.com/Bolero27/bastide-cards
 *
 * Plain JavaScript, no build step. Every card lives in this file and is built
 * from the same pieces, so the whole pack shares one look:
 *   1. Translations and helpers (languages, numbers, escaping).
 *   2. The Bastide style: shared CSS and HTML building blocks.
 *   3. BastideCard, the base class every card extends.
 *   4. The cards themselves.
 */

const BASTIDE_VERSION = '0.15.1';
const BASTIDE_REPO = 'https://github.com/Bolero27/bastide-cards';

/* ------------------------------------------------------------------------ */
/* 1. Translations and helpers                                              */
/* ------------------------------------------------------------------------ */

// Cards follow the language of the Home Assistant user profile. Any language
// missing here falls back to English, key by key.
const STRINGS = {
  en: {
    climate: {
      title: 'Heating & cooling',
      hp_on: 'Heat pump running',
      boiler_on: 'Boiler running',
      both_on: 'Heat pump and boiler running',
      cool_on: 'Air conditioning running',
      all_off: 'Everything off',
      above: 'Outdoor {outdoor}, above the {threshold} switch-over point',
      below: 'Outdoor {outdoor}, below the {threshold} switch-over point',
      between: 'Outdoor {outdoor}, between {low} and {high}: the current source stays on',
      cool_reason: 'Outdoor {outdoor}, the house is being cooled',
      off_reason: 'Nothing is running',
      gauge_label: 'Outdoor {outdoor}, switch-over at {threshold}',
      threshold_boiler: 'Boiler threshold: {value}',
      threshold_hp: 'Heat pump threshold: {value}',
      threshold_single: 'Switch-over point: {value}',
      zone_boiler: 'Boiler',
      zone_hp: 'Heat pump',
      heating: 'Heating',
      standby: 'Standby',
      on: 'On',
      cooling: 'Cooling',
      drying: 'Drying',
      fan: 'Fan only',
      off: 'Off',
      unavailable: 'Unavailable',
      missing: 'Entity not found',
      with_target: '{status} · target {target}',
      setup: 'Choose your heat pumps and boilers in the card editor.',
      target: 'Target',
      room: 'room {value}',
      lower: 'Lower the target',
      raise: 'Raise the target',
      central_mode: 'Thermostats mode',
      rooms: 'Rooms',
      preset: 'Setting',
      hvac_mode: 'Mode',
      fan_mode: 'Fan speed',
      swing: 'Swing',
      swing_vertical: 'Up and down',
      swing_horizontal: 'Side to side',
      last_day: 'Last 24 hours',
      span: '{low} to {high}',
      yesterday: 'Yesterday {time}',
      modes: {
        heat: 'Heat', cool: 'Cool', heat_cool: 'Heat / cool', auto: 'Auto', fan_only: 'Fan', dry: 'Dry', off: 'Off',
      },
      presets: {
        comfort: 'Comfort', eco: 'Eco', boost: 'Boost', home: 'Home', sleep: 'Sleep', activity: 'Activity', away: 'Away', frost: 'Frost',
      },
      fans: {
        auto: 'Auto', quiet: 'Quiet', low: 'Low', medium: 'Medium', high: 'High', on: 'On', off: 'Off',
      },
    },
    agenda: {
      title: 'Calendar',
      all_day: 'All day',
      empty: 'Nothing planned in the next {days} days.',
      setup: 'Choose one or more calendars in the card editor.',
      error: 'The calendar could not be read.',
      hide: 'Hide',
      hidden_one: '1 event hidden · Show again',
      hidden_other: '{count} events hidden · Show again',
      today: 'Today',
      whole_day: 'All day',
      period: '{start} to {end}',
      more: '+ {count} more',
    },
    heating: {
      title: 'Heating check',
      period: 'Period',
      period_24: '24 h',
      period_48: '48 h',
      period_168: '7 d',
      period_note_24: 'Over the last 24 hours',
      period_note_48: 'Over the last 48 hours',
      period_note_168: 'Over the last 7 days',
      kpi_outdoor: 'Mean outdoor',
      kpi_hp: 'Heat pump',
      kpi_boiler: 'Boiler',
      kpi_running: 'Running',
      kpi_switches: 'Switch-overs',
      kpi_all_ok: 'All at the right thresholds',
      kpi_some: '{n} to check',
      kpi_check: 'To check',
      kpi_check_note: 'See the log below',
      kpi_nothing: 'Nothing to report',
      outdoor_title: 'Outdoor temperature and switch-over points',
      outdoor: 'Outdoor',
      threshold_hp: 'Heat pump threshold {value}',
      threshold_boiler: 'Boiler threshold {value}',
      min: 'min {value}',
      max: 'max {value}',
      source: 'Source',
      mode: 'Mode',
      src_pac: 'Heat pump',
      src_boiler: 'Boiler',
      src_cool: 'Cooling',
      src_off: 'Off',
      rooms_title: 'Does each room follow its target?',
      legend_room: 'Room temperature',
      legend_target: 'Target',
      legend_hp: 'Heating',
      verdict_ok: 'Follows its target',
      verdict_off: 'Off over the period',
      verdict_gap: '{value} below target on average',
      verdict_off_time: 'off {hours} h',
      verdict_off_gap: 'off {hours} h, {cold} h of it below target',
      legend_off: 'Off',
      no_data: 'No history yet.',
      log_title: 'What the automation did',
      col_when: 'When',
      col_what: 'What happened',
      col_why: 'Why',
      col_check: 'Check',
      to_boiler: 'Switch to the boiler',
      back_pac: 'Back to the heat pump',
      start_pac: 'Heat pump on',
      start_boiler: 'Boiler on',
      start_cool: 'Air conditioning on',
      start_off: 'Heating off',
      why_outdoor: 'Outdoor {value}',
      why_check_boiler: 'Outdoor {value}, above the heat pump threshold',
      why_check_pac: 'Outdoor {value}, below the boiler threshold',
      mode_change: 'Mode {mode}',
      ok: 'As expected',
      check: 'To check',
      info: 'Info',
      loading: 'Reading the history…',
      error: 'The history could not be read.',
      empty: 'Nothing happened over this period.',
    },
    insulation: {
      title: 'How the home reacts',
      setup: 'Choose the outdoor sensor and the rooms in the card configuration.',
      loading: 'Reading the statistics…',
      error: 'The statistics could not be read.',
      intro: 'These indicators compare the rooms with each other and one year with the next, and show where to look first. They are not a diagnosis: to find a defect, use a thermal camera or an air-tightness test.',
      winter: 'Winter · keeping the heat in',
      summer: 'Summer · keeping the heat out',
      signature: 'Energy signature',
      signature_sub: 'Heat delivered per day against the mean outdoor temperature · heat pumps: electricity × {scop}',
      signature_boiler: ' · boiler: hours × {kw} kW',
      signature_noboiler: ' · {n} boiler days left out (no gas data)',
      legend_hp_day: 'Heat pump day',
      legend_boiler_day: 'Boiler day',
      slope: 'Slope ≈ {kwh} kWh per day and per degree, i.e. losses of about {wk} W/K (±15–30 %)',
      balance: 'Balance ≈ {value}: above it, no heating needed',
      need_days: 'Not enough heating days yet: {n} of the 10 needed.',
      tau: 'Time constant of each room',
      tau_sub: 'Hours to lose 63 % of the gap with outdoors, heating off at night · longer is better',
      tau_none: 'No night without heating in the last 30 days yet.',
      tau_missing: 'No usable night yet',
      tau_nights: '{n} nights',
      tau_few: '{n} night(s) · to be confirmed',
      tau_insight: '{room} loses its heat {ratio} times faster than {best}. Look at its window, shutter box and outside wall first, ideally with a thermal camera.',
      hot_day: 'A hot day, air conditioning off',
      hot_sub: '{room}, {date}',
      outdoor: 'Outdoor',
      damping: 'Damping',
      damping_note: 'Indoors varies {n} times less than outdoors',
      lag: 'Time lag',
      lag_note: 'The heat peak arrives {n} h later indoors',
      no_hot_day: 'No full summer day with the air conditioning off was found.',
      overheating: 'Overheating last summer, air conditioning off',
      since: 'since {date}',
      overheating_sub: 'Hours counted only while the air conditioning is off · outdoor temperature from the weather service',
      no_summer: 'No summer data yet.',
      col_room: 'Room',
      col_measure: 'Measure',
      col_value: 'Value',
      col_ref: 'Benchmark',
      col_verdict: 'Verdict',
      measure_living: 'Hours above adaptive comfort (EN 16798-1, cat. II)',
      measure_bedroom: 'Night hours above 26 °C',
      ref_living: '≤ 60 h · 3 % of 9 am–10 pm hours, May–Sept. (TM59)',
      ref_bedroom: '≤ 32 h · 1 % of 10 pm–7 am hours (TM59)',
      pass: 'As expected',
      fail: 'Exceeded',
      methods: 'Method and sources',
      col_indicator: 'Indicator',
      col_how: 'What is calculated',
      col_source: 'Based on',
      col_limits: 'Limits',
      m_signature_name: 'Energy signature',
      m_signature_what: 'Line of the heat delivered per day against the mean outdoor temperature. Its slope gives the home’s losses; where it reaches zero, the balance temperature.',
      m_signature_source: 'PRISM method (Fels, 1986); critical review by Hammarsten (Applied Energy, 1987); in-situ methods compared with co-heating (Bauwens and Roels, Energy and Buildings, 2014)',
      m_signature_limits: 'Sun and occupants also heat and skew the slope. Reliable to compare two winters; as an absolute value, allow ±15 to 30 %. The heat pump COP changes with the cold.',
      m_tau_name: 'Time constant',
      m_tau_what: 'How fast each room moves towards the outdoor temperature with the heating off (Newton’s law of cooling).',
      m_tau_source: 'Simple resistance-capacitance model (Bacher and Madsen, Energy and Buildings, 2011); principle of the QUB method (Alzetto et al., Energy and Buildings, 2018)',
      m_tau_limits: 'Mixes insulation and thermal mass; rooms exchange heat with each other. Measured at night, doors and windows shut.',
      m_damping_name: 'Damping and time lag',
      m_damping_what: 'Ratio between the indoor and outdoor temperature swing over a day, and the delay between both peaks.',
      m_damping_source: 'Decrement factor and time lag of EN ISO 13786, measured here at room scale',
      m_damping_limits: 'Valid with the air conditioning off and shutters and windows in the same position all day.',
      m_overheating_name: 'Overheating',
      m_overheating_what: 'Hours spent above a comfort limit.',
      m_overheating_source: 'Adaptive comfort of EN 16798-1; CIBSE TM59 criteria for homes (2017)',
      m_overheating_limits: 'Sensor out of direct sun. The 2026 edition of TM59 counts hot nights rather than hours.',
      methods_note: 'For reliable figures: energy readings (gas meter, air conditioners’ electricity), at least a full season, nights without heating for the time constant, and windows shut during the measurements.',
    },
    camera: {
      offline: 'Camera unavailable',
      live: 'Live',
      hidden: 'Hidden',
      hidden_image: 'Image hidden',
      hide: 'Hide the image',
      move: 'Turn the camera',
      up: 'Turn up',
      down: 'Turn down',
      left: 'Turn left',
      right: 'Turn right',
      night_vision: 'Night vision',
      options: { auto: 'Auto', on: 'On', off: 'Off' },
    },
    expanded: {
      open: 'See everything',
      close: 'Close',
    },
    nav: {
      aria: 'Dashboard views',
    },
    clock: {
      wake: 'Open the dashboard',
      sleep: 'Show the clock full screen',
    },
    media: {
      setup: 'Choose a media player in the card editor.',
      nothing: 'Nothing playing',
      off: 'Off',
      paused: 'Paused',
      unavailable: 'Speaker unavailable',
      play: 'Play',
      pause: 'Pause',
      previous: 'Previous track',
      next: 'Next track',
      mute: 'Mute',
      unmute: 'Unmute',
      volume_down: 'Volume down',
      volume_up: 'Volume up',
      volume_to: 'Volume {value} %',
      players: 'Speakers',
      browse: 'Choose music',
      choose: 'Choose',
      change: 'Change speaker or music',
      back: 'Back to what is playing',
      title: 'Music',
      pick: 'Choose some music',
      up_next: 'Next: {title}',
      live: 'Live',
      seek: 'Move within the track',
      shuffle: 'Shuffle',
      repeat: 'Repeat',
      browse_all: 'Browse everything',
      turn_on: 'Turn on',
      turn_off: 'Turn off',
      muted: 'Mute',
    },
    weather: {
      title: 'Weather',
      setup: 'Choose a weather entity in the card editor.',
      unavailable: 'Weather unavailable',
      now: 'Weather now',
      hours: 'Next hours',
      days: 'Next days',
      range: '{low} to {high}',
      wind: 'Wind {value}',
      alert_yellow: 'Yellow alert',
      alert_orange: 'Orange alert',
      alert_red: 'Red alert',
      alert_on: 'Weather alert',
      alert_named: '{name}: {level}',
      range_today: '{low} to {high} today',
      wind_speed: 'Wind',
      gusts: 'Gusts',
      humidity: 'Humidity',
      pressure: 'Pressure',
      rain_today: 'Rain today',
      dry: 'Dry',
      conditions: {
        'clear-night': 'Clear', cloudy: 'Cloudy', exceptional: 'Exceptional', fog: 'Fog', hail: 'Hail',
        lightning: 'Thunderstorm', 'lightning-rainy': 'Stormy rain', partlycloudy: 'Partly cloudy', pouring: 'Heavy rain',
        rainy: 'Rain', snowy: 'Snow', 'snowy-rainy': 'Sleet', sunny: 'Sunny', windy: 'Windy', 'windy-variant': 'Windy, cloudy',
      },
    },
    presence: {
      title: 'Home',
      outdoor: 'Outdoor',
      modes: 'Presence modes',
      unavailable: 'Unavailable',
      setup: 'Choose the helper that holds your presence modes in the card editor.',
    },
    entities: {
      setup: 'Choose entities in the card editor.',
      unavailable: 'Unavailable',
      missing: 'Entity not found',
      toggle: 'Turn {name} on or off',
    },
    layers: {
      title: 'How it all works',
      setup: 'Describe your home in YAML: layers, groups, and what each item needs. See the README for an example.',
      works: 'How it works',
      failure: 'Simulate a failure',
      works_hint: 'Tap an item to see everything behind it, layer by layer.',
      failure_hint: 'Tap an item to make it fail. The failure climbs the layers.',
      fine: 'All good',
      quiet: 'No failure detected',
      starting: 'Home Assistant is starting',
      starting_hint: 'Some items do not answer yet: wait a few minutes before trusting the failures.',
      counts: '{seen} items monitored, {blind} without a sensor.',
      blind: 'Not monitored',
      blind_hint: 'Dotted on the map, most important first. The card cannot tell when they fail: at best it sees the effects.',
      blind_one: 'Not monitored: no sensor tells whether it works.',
      since: 'Since {when}',
      suspects: 'Possible cause, not monitored: {names}',
      fix: 'What to do',
      try: 'Try: {step}',
      doc: 'Documentation',
      weak: 'Running, with a warning',
      down_one: '{name} is not working',
      down: '{count} failures right now',
      touched_one: 'Affects one other item',
      touched: 'Affects {count} other items',
      watch: 'Keep an eye on',
      update: 'Update available',
      updates: 'Updates available',
      unmapped: 'Devices not on this card',
      missing: 'Entities not found',
      notes: 'Details and notes',
      close: 'Close',
      address: 'Address',
      link: 'Page',
      behind: 'What is behind it',
      serves: 'Directly used by',
      what_if: 'What if it fails?',
      failed: '{name} fails',
      trace_hint: 'Tap a line to see the path of the failure.',
      unseen: 'Nothing you would notice right away.',
      alone: 'Nothing else is affected.',
      stops: 'Stops working',
      weaker: 'Still works, less well',
      because: 'Because of: {path}',
      technical: 'Behind the scenes',
    },
    editor: {
      presence: {
        entity: 'Presence modes (input_select or select)',
        title: 'Title',
        outdoor_entity: 'Outdoor temperature sensor (optional)',
        season_entity: 'Season (optional)',
        layout: 'Layout',
        layout_full: 'Current mode in large type, buttons below',
        layout_bar: 'One row of buttons',
      },
      entities: {
        title: 'Title',
        icon: 'Icon',
        color: 'Colour',
        entities: 'Entities',
        layout: 'Layout',
        layout_rows: 'List',
        layout_tiles: 'Large tiles',
        expand: 'Media players open in large: power and volume',
      },
      agenda: {
        entities: 'Calendars',
        title: 'Title',
        color: 'Colour',
        days: 'Days ahead',
        max_events: 'Events shown',
        swipe_to_hide: 'Swipe an event aside to hide it',
        compact: 'One line per event, without the title',
        expand: 'Tap to see three weeks in large',
      },
      camera: {
        entity: 'Camera',
        title: 'Title',
        name: 'Label on the image',
        entities: 'Devices below the image',
        compact: 'Only the image, without the title',
        expand: 'Tap to see the image in large, with the settings below',
        expand_minutes: 'Minutes before it closes by itself (0: stays open)',
        move_up: 'Turn up (button)',
        move_down: 'Turn down (button)',
        move_left: 'Turn left (button)',
        move_right: 'Turn right (button)',
        night_vision_entity: 'Night vision (select)',
        privacy_entity: 'Privacy mode, which hides the image (switch)',
      },
      clock: {
        screensaver: 'Full-screen clock after (minutes)',
        screensaver_help: 'After this time without a touch, the time fills the screen. Tap it to come back. Leave empty for a plain clock.',
        screensaver_path: 'View to come back to (optional)',
        layout: 'Layout',
        layout_time: 'Time only',
        layout_bar: 'Bar with the date and the outdoor temperature',
        outdoor_entity: 'Outdoor temperature sensor (bar)',
        season_entity: 'Season (bar)',
        weather_entity: 'Weather (bar)',
        weather_entity_help: 'Shows the weather in place of the outdoor temperature and the season.',
        alert_entity: 'Weather alert (bar, optional)',
        full_screen: 'Hide the menu and the top bar of Home Assistant',
        full_screen_help: 'As long as this card is on the page. Other views keep them.',
      },
      media: {
        entity: 'Main media player',
        players: 'Other speakers (optional)',
        players_help: 'Buttons to switch between speakers. Until one is picked, the card shows the one that is playing.',
        title: 'Title',
        color: 'Colour',
        browse_path: 'Page to choose music (optional)',
        browse_path_help: 'A path starting with /, for example the panel of your music app. Adds a button at the bottom of the card.',
        compact: 'Compact, without the title',
        compact_help: 'When nothing is playing, shows the speakers and the shortcuts. Shortcuts are set in YAML, see the README.',
        expand: 'Tap to see everything in large',
      },
      weather: {
        entity: 'Weather',
        alert_entity: 'Weather alert (optional)',
        alert_entity_help: 'A sensor with a green, yellow, orange or red state, or a binary sensor. Shown only during an alert.',
        title: 'Title',
        color: 'Colour',
        compact: 'Only the next hours and days',
        expand: 'Tap to see everything in large',
      },
      layers: {
        title: 'Title',
        check_devices: 'List the devices missing from the card',
        layers: 'Layers, from what you touch down to the hardware',
        layers_help: 'See the README for every option.',
      },
      colors: {
        orange: 'Orange', blue: 'Blue', pink: 'Pink', violet: 'Violet',
        teal: 'Teal', yellow: 'Yellow', green: 'Green', steel: 'Steel blue',
      },
      climate: {
        title: 'Title',
        heat_pumps: 'Heat pumps',
        boilers: 'Boilers',
        outdoor_entity: 'Outdoor temperature sensor',
        boiler_threshold_entity: 'Boiler threshold (helper)',
        boiler_threshold_entity_help: 'Below this outdoor temperature, the boiler takes over. Pick the helper your automations use, so the card always matches them.',
        heat_pump_threshold_entity: 'Heat pump threshold (helper)',
        heat_pump_threshold_entity_help: 'Above this outdoor temperature, the heat pumps take over again. Leave empty if it is the same as the boiler threshold.',
        switch_over: 'Fixed switch-over temperature',
        switch_over_help: 'Used when no helper is chosen.',
        season_entity: 'Season (optional)',
        presence_entity: 'Presence (optional)',
        gauge_min: 'Gauge minimum',
        gauge_max: 'Gauge maximum',
        layout: 'Layout',
        layout_rows: 'List',
        layout_tiles: 'Tiles with target buttons',
        layout_columns: 'Tall columns with target buttons',
        summary: 'Show the title, status and gauge',
        summary_help: 'Turn off to keep only the devices.',
        compact: 'Shorter columns',
        expand: 'Tap to see everything in large',
        central_mode_entity: 'Thermostats mode selector (optional)',
      },
    },
  },
  fr: {
    climate: {
      title: 'Chauffage et clim',
      hp_on: 'Pompe à chaleur en marche',
      boiler_on: 'Chaudière en marche',
      both_on: 'PAC et chaudière en marche',
      cool_on: 'Climatisation en marche',
      all_off: 'Tout est arrêté',
      above: 'Extérieur {outdoor}, au-dessus du seuil de {threshold}',
      below: 'Extérieur {outdoor}, sous le seuil de {threshold}',
      between: 'Extérieur {outdoor}, entre {low} et {high} : la source actuelle est conservée',
      cool_reason: 'Extérieur {outdoor}, la maison est rafraîchie',
      off_reason: 'Aucun appareil en marche',
      gauge_label: 'Extérieur {outdoor}, bascule à {threshold}',
      threshold_boiler: 'Seuil chaudière : {value}',
      threshold_hp: 'Seuil PAC : {value}',
      threshold_single: 'Seuil de bascule : {value}',
      zone_boiler: 'Chaudière',
      zone_hp: 'PAC',
      heating: 'Chauffe',
      standby: 'En veille',
      on: 'Allumé',
      cooling: 'Refroidit',
      drying: 'Déshumidifie',
      fan: 'Ventilation',
      off: 'Arrêt',
      unavailable: 'Indisponible',
      missing: 'Entité introuvable',
      with_target: '{status} · consigne {target}',
      setup: 'Choisissez vos pompes à chaleur et chaudières dans l’éditeur de la carte.',
      target: 'Consigne',
      room: 'pièce {value}',
      lower: 'Baisser la consigne',
      raise: 'Monter la consigne',
      central_mode: 'Mode des thermostats',
      rooms: 'Pièces',
      preset: 'Réglage',
      hvac_mode: 'Mode',
      fan_mode: 'Ventilation',
      swing: 'Balayage',
      swing_vertical: 'De haut en bas',
      swing_horizontal: 'De gauche à droite',
      last_day: 'Dernières 24 heures',
      span: 'de {low} à {high}',
      yesterday: 'Hier {time}',
      modes: {
        heat: 'Chauffe', cool: 'Clim', heat_cool: 'Chaud / froid', auto: 'Auto', fan_only: 'Ventile', dry: 'Sèche', off: 'Arrêt',
      },
      presets: {
        comfort: 'Confort', eco: 'Éco', boost: 'Boost', home: 'Maison', sleep: 'Sommeil', activity: 'Activité', away: 'Absent', frost: 'Hors-gel',
      },
      fans: {
        auto: 'Auto', quiet: 'Silence', low: 'Faible', medium: 'Moyen', high: 'Fort', on: 'Marche', off: 'Arrêt',
      },
    },
    agenda: {
      title: 'Agenda',
      all_day: 'Toute la journée',
      empty: 'Rien de prévu dans les {days} prochains jours.',
      setup: 'Choisissez un ou plusieurs calendriers dans l’éditeur de la carte.',
      error: 'Impossible de lire le calendrier.',
      hide: 'Masquer',
      hidden_one: '1 événement masqué · Réafficher',
      hidden_other: '{count} événements masqués · Réafficher',
      today: 'Aujourd’hui',
      whole_day: 'Journée',
      period: 'Du {start} au {end}',
      more: '+ {count} autres',
    },
    heating: {
      title: 'Contrôle du chauffage',
      period: 'Période',
      period_24: '24 h',
      period_48: '48 h',
      period_168: '7 j',
      period_note_24: 'Sur les dernières 24 h',
      period_note_48: 'Sur les dernières 48 h',
      period_note_168: 'Sur les 7 derniers jours',
      kpi_outdoor: 'Extérieur moyen',
      kpi_hp: 'Pompe à chaleur',
      kpi_boiler: 'Chaudière',
      kpi_running: 'En service',
      kpi_switches: 'Bascules',
      kpi_all_ok: 'Toutes aux bons seuils',
      kpi_some: '{n} à vérifier',
      kpi_check: 'À vérifier',
      kpi_check_note: 'Voir le journal plus bas',
      kpi_nothing: 'Rien à signaler',
      outdoor_title: 'Température extérieure et seuils de bascule',
      outdoor: 'Extérieur',
      threshold_hp: 'Seuil PAC {value}',
      threshold_boiler: 'Seuil chaudière {value}',
      min: 'min {value}',
      max: 'max {value}',
      source: 'Source',
      mode: 'Mode',
      src_pac: 'PAC',
      src_boiler: 'Chaudière',
      src_cool: 'Clim',
      src_off: 'Arrêt',
      rooms_title: 'Chaque pièce suit-elle sa consigne ?',
      legend_room: 'Température de la pièce',
      legend_target: 'Consigne',
      legend_hp: 'Chauffe',
      verdict_ok: 'Suit sa consigne',
      verdict_off: 'Arrêté sur la période',
      verdict_gap: 'En moyenne {value} sous la consigne',
      verdict_off_time: 'arrêté {hours} h',
      verdict_off_gap: 'arrêté {hours} h, dont {cold} h sous la consigne',
      legend_off: 'Arrêté',
      no_data: 'Pas encore d’historique.',
      log_title: 'Ce que l’automatisation a fait',
      col_when: 'Quand',
      col_what: 'Ce qui s’est passé',
      col_why: 'Pourquoi',
      col_check: 'Vérification',
      to_boiler: 'Bascule vers la chaudière',
      back_pac: 'Retour à la pompe à chaleur',
      start_pac: 'Pompe à chaleur en marche',
      start_boiler: 'Chaudière en marche',
      start_cool: 'Climatisation en marche',
      start_off: 'Chauffage arrêté',
      why_outdoor: 'Extérieur {value}',
      why_check_boiler: 'Extérieur {value}, au-dessus du seuil PAC',
      why_check_pac: 'Extérieur {value}, sous le seuil chaudière',
      mode_change: 'Mode {mode}',
      ok: 'Conforme',
      check: 'À vérifier',
      info: 'Info',
      loading: 'Lecture de l’historique…',
      error: 'Impossible de lire l’historique.',
      empty: 'Rien ne s’est passé sur cette période.',
    },
    insulation: {
      title: 'Comment le logement réagit',
      setup: 'Choisissez le capteur extérieur et les pièces dans la configuration de la carte.',
      loading: 'Lecture des statistiques…',
      error: 'Impossible de lire les statistiques.',
      intro: 'Ces indicateurs servent à comparer les pièces entre elles et une année à l’autre, et à savoir où chercher en premier. Ils ne remplacent pas un diagnostic : pour localiser un défaut, il faut une caméra thermique ou un test d’étanchéité à l’air.',
      winter: 'Hiver · garder la chaleur',
      summer: 'Été · se protéger de la chaleur',
      signature: 'Signature énergétique',
      signature_sub: 'Chaleur fournie par jour selon la température extérieure moyenne · PAC : électricité × {scop}',
      signature_boiler: ' · chaudière : heures × {kw} kW',
      signature_noboiler: ' · {n} jours de chaudière exclus (pas de données de gaz)',
      legend_hp_day: 'Jour PAC',
      legend_boiler_day: 'Jour chaudière',
      slope: 'Pente ≈ {kwh} kWh par jour et par degré, soit des pertes d’environ {wk} W/K (à ±15–30 %)',
      balance: 'Équilibre ≈ {value} : au-dessus, plus besoin de chauffer',
      need_days: 'Pas encore assez de jours de chauffage : {n} sur les 10 nécessaires.',
      tau: 'Constante de temps de chaque pièce',
      tau_sub: 'Heures pour perdre 63 % de l’écart avec l’extérieur, chauffage coupé la nuit · plus c’est long, mieux la pièce garde la chaleur',
      tau_none: 'Pas encore de nuit sans chauffage sur les 30 derniers jours.',
      tau_missing: 'Pas encore de nuit exploitable',
      tau_nights: '{n} nuits',
      tau_few: '{n} nuit(s) · à confirmer',
      tau_insight: '{room} perd sa chaleur {ratio} fois plus vite que {best}. Fenêtre, coffre de volet et mur extérieur sont à regarder en premier, idéalement avec une caméra thermique.',
      hot_day: 'Une journée chaude, clim coupée',
      hot_sub: '{room}, {date}',
      outdoor: 'Extérieur',
      damping: 'Amortissement',
      damping_note: 'L’intérieur varie {n} fois moins que l’extérieur',
      lag: 'Déphasage',
      lag_note: 'Le pic de chaleur arrive {n} h plus tard à l’intérieur',
      no_hot_day: 'Aucune journée d’été complète sans clim trouvée.',
      overheating: 'Surchauffe l’été dernier, clim coupée',
      since: 'depuis le {date}',
      overheating_sub: 'Heures comptées seulement quand la clim est coupée · température extérieure du service météo',
      no_summer: 'Pas encore de données d’été.',
      col_room: 'Pièce',
      col_measure: 'Mesure',
      col_value: 'Valeur',
      col_ref: 'Repère',
      col_verdict: 'Verdict',
      measure_living: 'Heures au-dessus du confort adaptatif (EN 16798-1, cat. II)',
      measure_bedroom: 'Heures de nuit au-dessus de 26 °C',
      ref_living: '≤ 60 h · 3 % des heures 9 h–22 h, mai à sept. (TM59)',
      ref_bedroom: '≤ 32 h · 1 % des heures 22 h–7 h (TM59)',
      pass: 'Conforme',
      fail: 'Dépassé',
      methods: 'Méthode et sources',
      col_indicator: 'Indicateur',
      col_how: 'Ce qu’on calcule',
      col_source: 'S’appuie sur',
      col_limits: 'Limites',
      m_signature_name: 'Signature énergétique',
      m_signature_what: 'Droite de la chaleur fournie par jour selon la température extérieure moyenne. La pente donne les pertes du logement, le point où elle s’annule la température d’équilibre.',
      m_signature_source: 'Méthode PRISM (Fels, 1986) ; revue critique de Hammarsten (Applied Energy, 1987) ; méthodes sur données réelles comparées au co-heating (Bauwens et Roels, Energy and Buildings, 2014)',
      m_signature_limits: 'Le soleil et les occupants chauffent aussi et faussent la pente. Fiable pour comparer deux hivers ; en valeur absolue, compter ±15 à 30 %. Le COP de la PAC varie avec le froid.',
      m_tau_name: 'Constante de temps',
      m_tau_what: 'Vitesse à laquelle chaque pièce se rapproche de la température extérieure quand le chauffage est coupé (loi de refroidissement de Newton).',
      m_tau_source: 'Modèle « résistance-capacité » simple (Bacher et Madsen, Energy and Buildings, 2011) ; principe de la méthode QUB (Alzetto et al., Energy and Buildings, 2018)',
      m_tau_limits: 'Mélange isolation et masse thermique ; les pièces échangent de la chaleur entre elles. Mesurée la nuit, portes et fenêtres fermées.',
      m_damping_name: 'Amortissement et déphasage',
      m_damping_what: 'Rapport entre la variation de température intérieure et extérieure sur une journée, et décalage entre les deux pics.',
      m_damping_source: 'Facteur d’amortissement et déphasage de la norme EN ISO 13786, mesurés ici à l’échelle de la pièce',
      m_damping_limits: 'Valable clim coupée, avec volets et fenêtres dans la même position toute la journée.',
      m_overheating_name: 'Surchauffe',
      m_overheating_what: 'Heures passées au-dessus d’une limite de confort.',
      m_overheating_source: 'Confort adaptatif de la norme EN 16798-1 ; critères des logements CIBSE TM59 (2017)',
      m_overheating_limits: 'Sonde à l’abri du soleil direct. La version 2026 de la TM59 compte des nuits chaudes plutôt que des heures.',
      methods_note: 'Pour des chiffres fiables : les relevés d’énergie (compteur gaz, électricité des clims), au moins une saison complète, des nuits sans chauffage pour la constante de temps, et les fenêtres fermées pendant les mesures.',
    },
    camera: {
      offline: 'Caméra indisponible',
      live: 'Direct',
      hidden: 'Cachée',
      hidden_image: 'Image cachée',
      hide: 'Cacher l’image',
      move: 'Tourner la caméra',
      up: 'Tourner vers le haut',
      down: 'Tourner vers le bas',
      left: 'Tourner à gauche',
      right: 'Tourner à droite',
      night_vision: 'Vision de nuit',
      options: { auto: 'Auto', on: 'Oui', off: 'Non' },
    },
    expanded: {
      open: 'Tout voir',
      close: 'Fermer',
    },
    nav: {
      aria: 'Vues du dashboard',
    },
    clock: {
      wake: 'Ouvrir le tableau de bord',
      sleep: 'Afficher l’heure en plein écran',
    },
    media: {
      setup: 'Choisissez un lecteur multimédia dans l’éditeur de la carte.',
      nothing: 'Rien en lecture',
      off: 'Éteint',
      paused: 'En pause',
      unavailable: 'Enceinte indisponible',
      play: 'Lecture',
      pause: 'Pause',
      previous: 'Morceau précédent',
      next: 'Morceau suivant',
      mute: 'Couper le son',
      unmute: 'Remettre le son',
      volume_down: 'Baisser le volume',
      volume_up: 'Monter le volume',
      volume_to: 'Volume {value} %',
      players: 'Enceintes',
      browse: 'Choisir la musique',
      choose: 'Choisir',
      change: 'Changer d’enceinte ou de musique',
      back: 'Revenir à la lecture',
      title: 'Musique',
      pick: 'Choisissez une musique',
      up_next: 'Ensuite : {title}',
      live: 'En direct',
      seek: 'Avancer ou reculer dans le morceau',
      shuffle: 'Lecture au hasard',
      repeat: 'Répéter',
      browse_all: 'Tout parcourir',
      turn_on: 'Allumer',
      turn_off: 'Éteindre',
      muted: 'Muet',
    },
    weather: {
      title: 'Météo',
      setup: 'Choisissez une entité météo dans l’éditeur de la carte.',
      unavailable: 'Météo indisponible',
      now: 'Météo du moment',
      hours: 'Prochaines heures',
      days: 'Prochains jours',
      range: '{low} à {high}',
      wind: 'Vent {value}',
      alert_yellow: 'Vigilance jaune',
      alert_orange: 'Vigilance orange',
      alert_red: 'Vigilance rouge',
      alert_on: 'Alerte météo',
      alert_named: '{name} : {level}',
      range_today: 'De {low} à {high} aujourd’hui',
      wind_speed: 'Vent',
      gusts: 'Rafales',
      humidity: 'Humidité',
      pressure: 'Pression',
      rain_today: 'Pluie du jour',
      dry: 'Sec',
      conditions: {
        'clear-night': 'Nuit claire', cloudy: 'Nuageux', exceptional: 'Exceptionnel', fog: 'Brouillard', hail: 'Grêle',
        lightning: 'Orage', 'lightning-rainy': 'Orage et pluie', partlycloudy: 'Éclaircies', pouring: 'Forte pluie',
        rainy: 'Pluie', snowy: 'Neige', 'snowy-rainy': 'Neige fondue', sunny: 'Soleil', windy: 'Vent', 'windy-variant': 'Vent et nuages',
      },
    },
    presence: {
      title: 'Maison',
      outdoor: 'Extérieur',
      modes: 'Modes de présence',
      unavailable: 'Indisponible',
      setup: 'Choisissez le helper qui contient vos modes de présence dans l’éditeur de la carte.',
    },
    entities: {
      setup: 'Choisissez les entités dans l’éditeur de la carte.',
      unavailable: 'Indisponible',
      missing: 'Entité introuvable',
      toggle: 'Allumer ou éteindre {name}',
    },
    layers: {
      title: 'Comment tout fonctionne',
      setup: 'Décrivez votre maison en YAML : les étages, les groupes, et ce dont chaque élément a besoin. Voir l’exemple du README.',
      works: 'Comment ça marche',
      failure: 'Simuler une panne',
      works_hint: 'Touchez un élément pour voir tout ce qu’il y a derrière, étage par étage.',
      failure_hint: 'Touchez un élément pour le mettre en panne. La panne remonte les étages.',
      fine: 'Tout va bien',
      quiet: 'Aucune panne détectée',
      starting: 'Home Assistant démarre',
      starting_hint: 'Certains éléments ne répondent pas encore : attendez quelques minutes avant de croire aux pannes.',
      counts: '{seen} éléments surveillés, {blind} sans capteur.',
      blind: 'Non surveillés',
      blind_hint: 'En pointillés sur la carte, les plus importants d’abord. La carte ne sait pas dire s’ils tombent en panne : au mieux, elle en voit les effets.',
      blind_one: 'Non surveillé : aucun capteur ne dit s’il marche.',
      since: 'Depuis {when}',
      suspects: 'Cause possible, sans capteur : {names}',
      fix: 'Quoi faire',
      try: 'À essayer : {step}',
      doc: 'Documentation',
      weak: 'Ça marche, avec une alerte',
      down_one: '{name} ne marche plus',
      down: '{count} pannes en cours',
      touched_one: 'Touche un autre élément',
      touched: 'Touche {count} autres éléments',
      watch: 'À surveiller',
      update: 'Mise à jour disponible',
      updates: 'Mises à jour disponibles',
      unmapped: 'Appareils absents de la carte',
      missing: 'Entités introuvables',
      notes: 'Détails et points à surveiller',
      close: 'Fermer',
      address: 'Adresse',
      link: 'Page',
      behind: 'Ce qu’il y a derrière',
      serves: 'Sert directement à',
      what_if: 'Et si ça tombe ?',
      failed: '{name} en panne',
      trace_hint: 'Touchez une ligne pour voir par où passe la panne.',
      unseen: 'Rien de visible tout de suite.',
      alone: 'Rien d’autre n’est touché.',
      stops: 'Ne marche plus',
      weaker: 'Marche encore, en moins bien',
      because: 'À cause de : {path}',
      technical: 'Touché dans la technique',
    },
    editor: {
      presence: {
        entity: 'Modes de présence (input_select ou select)',
        title: 'Titre',
        outdoor_entity: 'Capteur de température extérieure (facultatif)',
        season_entity: 'Saison (facultatif)',
        layout: 'Disposition',
        layout_full: 'Mode actuel en grand, boutons dessous',
        layout_bar: 'Une ligne de boutons',
      },
      entities: {
        title: 'Titre',
        icon: 'Icône',
        color: 'Couleur',
        entities: 'Entités',
        layout: 'Disposition',
        layout_rows: 'Liste',
        layout_tiles: 'Grandes tuiles',
        expand: 'Les lecteurs multimédias s’ouvrent en grand : marche et volume',
      },
      agenda: {
        entities: 'Calendriers',
        title: 'Titre',
        color: 'Couleur',
        days: 'Jours à afficher',
        max_events: 'Événements affichés',
        swipe_to_hide: 'Glisser un événement sur le côté pour le masquer',
        compact: 'Une ligne par événement, sans le titre',
        expand: 'S’ouvre en grand d’un appui, sur trois semaines',
      },
      camera: {
        entity: 'Caméra',
        title: 'Titre',
        name: 'Nom sur l’image',
        entities: 'Appareils sous l’image',
        compact: 'L’image seule, sans le titre',
        expand: 'S’ouvre en grand d’un appui, avec les réglages ci-dessous',
        expand_minutes: 'Minutes avant de se refermer seule (0 : reste ouverte)',
        move_up: 'Tourner vers le haut (bouton)',
        move_down: 'Tourner vers le bas (bouton)',
        move_left: 'Tourner à gauche (bouton)',
        move_right: 'Tourner à droite (bouton)',
        night_vision_entity: 'Vision de nuit (liste de choix)',
        privacy_entity: 'Mode privé, qui cache l’image (interrupteur)',
      },
      clock: {
        screensaver: 'Heure en plein écran après (minutes)',
        screensaver_help: 'Après ce délai sans toucher l’écran, l’heure le remplit. Un appui ramène le tableau de bord. Laissez vide pour une simple horloge.',
        screensaver_path: 'Vue à rouvrir (facultatif)',
        layout: 'Disposition',
        layout_time: 'Heure seule',
        layout_bar: 'Bandeau avec la date et la température extérieure',
        outdoor_entity: 'Capteur de température extérieure (bandeau)',
        season_entity: 'Saison (bandeau)',
        weather_entity: 'Météo (bandeau)',
        weather_entity_help: 'Affiche la météo à la place de la température extérieure et de la saison.',
        alert_entity: 'Vigilance météo (bandeau, facultatif)',
        full_screen: 'Cacher le menu et la barre du haut de Home Assistant',
        full_screen_help: 'Tant que cette carte est sur la page. Les autres vues les gardent.',
      },
      media: {
        entity: 'Lecteur multimédia principal',
        players: 'Autres enceintes (facultatif)',
        players_help: 'Des boutons pour passer d’une enceinte à l’autre. Tant qu’aucune n’est choisie, la carte montre celle qui joue.',
        title: 'Titre',
        color: 'Couleur',
        browse_path: 'Page pour choisir la musique (facultatif)',
        browse_path_help: 'Un chemin commençant par /, par exemple le panneau de votre appli de musique. Ajoute un bouton en bas de la carte.',
        compact: 'Compacte, sans le titre',
        compact_help: 'Quand rien ne joue, affiche les enceintes et les raccourcis. Les raccourcis se règlent en YAML, voir le README.',
        expand: 'S’ouvre en grand d’un appui, avec tous les réglages',
      },
      weather: {
        entity: 'Météo',
        alert_entity: 'Vigilance météo (facultatif)',
        alert_entity_help: 'Un capteur dont l’état est vert, jaune, orange ou rouge, ou un capteur binaire. Affiché seulement pendant une alerte.',
        title: 'Titre',
        color: 'Couleur',
        compact: 'Seulement les prochaines heures et les prochains jours',
        expand: 'S’ouvre en grand d’un appui, avec tous les réglages',
      },
      layers: {
        title: 'Titre',
        check_devices: 'Lister les appareils absents de la carte',
        layers: 'Étages, de ce que vous touchez jusqu’au matériel',
        layers_help: 'Toutes les options sont dans le README.',
      },
      colors: {
        orange: 'Orange', blue: 'Bleu', pink: 'Rose', violet: 'Violet',
        teal: 'Turquoise', yellow: 'Jaune', green: 'Vert', steel: 'Bleu acier',
      },
      climate: {
        title: 'Titre',
        heat_pumps: 'Pompes à chaleur',
        boilers: 'Chaudières',
        outdoor_entity: 'Capteur de température extérieure',
        boiler_threshold_entity: 'Seuil chaudière (helper)',
        boiler_threshold_entity_help: 'Sous cette température extérieure, la chaudière prend le relais. Choisissez le helper utilisé par vos automatisations : la carte restera toujours d’accord avec elles.',
        heat_pump_threshold_entity: 'Seuil PAC (helper)',
        heat_pump_threshold_entity_help: 'Au-dessus de cette température extérieure, les PAC reprennent la main. Laissez vide si c’est le même seuil que la chaudière.',
        switch_over: 'Seuil fixe',
        switch_over_help: 'Utilisé si aucun helper n’est choisi.',
        season_entity: 'Saison (facultatif)',
        presence_entity: 'Présence (facultatif)',
        gauge_min: 'Minimum de la jauge',
        gauge_max: 'Maximum de la jauge',
        layout: 'Disposition',
        layout_rows: 'Liste',
        layout_tiles: 'Tuiles avec boutons de consigne',
        layout_columns: 'Hautes colonnes avec boutons de consigne',
        summary: 'Afficher le titre, l’état et la jauge',
        summary_help: 'Décochez pour ne garder que les appareils.',
        compact: 'Colonnes moins hautes',
        expand: 'S’ouvre en grand d’un appui, avec tous les réglages',
        central_mode_entity: 'Sélecteur du mode des thermostats (facultatif)',
      },
    },
  },
};

// Last Home Assistant object seen by any card. The visual editor has no direct
// access to it, and needs it to pick the language of its labels.
let lastHass;

function languageOf(hass) {
  const source = hass || lastHass || document.querySelector('home-assistant')?.hass;
  const code = String(source?.locale?.language || source?.language || navigator.language || 'en');
  const base = code.toLowerCase().split('-')[0];
  return STRINGS[base] ? base : 'en';
}

function lookup(hass, key) {
  const find = (lang) => key.split('.').reduce((node, part) => (node == null ? undefined : node[part]), STRINGS[lang]);
  const text = find(languageOf(hass));
  return typeof text === 'string' ? text : find('en');
}

function translate(hass, key, vars = {}) {
  const text = lookup(hass, key);
  if (typeof text !== 'string') return key;
  return text.replace(/\{(\w+)\}/g, (match, name) => (name in vars ? vars[name] : match));
}

function escapeHtml(value) {
  return String(value ?? '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[ch]);
}

function toNumber(value) {
  if (value === null || value === undefined || value === '') return null;
  const number = Number(value);
  return Number.isFinite(number) ? number : null;
}

// Honours the number format chosen in the Home Assistant user profile.
function numberLocale(hass) {
  const locale = hass?.locale || {};
  const language = locale.language || hass?.language || 'en';
  switch (locale.number_format) {
    case 'comma_decimal': return { locale: 'en-US', grouping: true };
    case 'decimal_comma': return { locale: 'de', grouping: true };
    case 'space_comma': return { locale: 'fr', grouping: true };
    case 'system': return { locale: undefined, grouping: true };
    case 'none': return { locale: language, grouping: false };
    default: return { locale: language, grouping: true };
  }
}

// Whole numbers stay whole (21), others keep one decimal (20.4).
function formatNumber(hass, value, digits) {
  const places = digits ?? (Number.isInteger(value) ? 0 : 1);
  const { locale, grouping } = numberLocale(hass);
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: places,
      maximumFractionDigits: places,
      useGrouping: grouping,
    }).format(value);
  } catch (err) {
    return value.toFixed(places);
  }
}

function formatTemperature(hass, value, unit, digits) {
  return `${formatNumber(hass, value, digits)} ${unit}`;
}

function formatState(hass, stateObj) {
  if (!stateObj) return '';
  try {
    if (typeof hass.formatEntityState === 'function') return hass.formatEntityState(stateObj);
  } catch (err) {
    // Older Home Assistant versions: fall back to the raw state.
  }
  return stateObj.state;
}

function isUsable(stateObj) {
  return Boolean(stateObj) && stateObj.state !== 'unavailable' && stateObj.state !== 'unknown';
}

// Numeric value of an entity, or null when it is missing or not a number.
function entityNumber(hass, entityId) {
  if (!entityId) return null;
  const stateObj = hass.states[entityId];
  return isUsable(stateObj) ? toNumber(stateObj.state) : null;
}

// Accepts `climate.x`, `[climate.x, …]` or `[{ entity: climate.x, name }, …]`.
function entityItems(value) {
  if (!value) return [];
  const list = Array.isArray(value) ? value : [value];
  return list
    .map((item) => (typeof item === 'string' ? { entity: item } : item))
    .filter((item) => item && typeof item.entity === 'string' && item.entity.includes('.'));
}

function entityList(value) {
  return entityItems(value).map((item) => item.entity);
}

function fireMoreInfo(node, entityId) {
  node.dispatchEvent(new CustomEvent('hass-more-info', {
    detail: { entityId },
    bubbles: true,
    composed: true,
  }));
}

// The Bastide theme sets `bastide-style: hud`. Cards then switch to their HUD
// look and load the theme's fonts, unless the theme sets `bastide-fonts: none`.
function themeVar(node, name) {
  return getComputedStyle(node).getPropertyValue(`--${name}`).trim();
}

function loadHudFonts(node) {
  if (document.getElementById('bastide-fonts') || themeVar(node, 'bastide-fonts') === 'none') return;
  const link = document.createElement('link');
  link.id = 'bastide-fonts';
  link.rel = 'stylesheet';
  link.href = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:ital,wght@0,600;0,700;1,700;1,800&family=Barlow:wght@400;500;600&display=swap';
  document.head.appendChild(link);
}

// Accent colours shared by the whole pack, in a fixed order.
const ACCENTS = ['orange', 'blue', 'pink', 'violet', 'teal', 'yellow', 'green', 'steel'];

function accentName(value, fallback = 'orange') {
  return ACCENTS.includes(value) ? value : fallback;
}

// A card's `layout` setting in the visual editor, the default one first.
const layoutField = (card, values) => ({
  name: 'layout',
  selector: {
    select: {
      mode: 'dropdown',
      options: values.map((value) => ({ value, label: lookup(null, `editor.${card}.layout_${value}`) || value })),
    },
  },
});

// The `scale` option of a card: how many times larger it is drawn. Anything
// that is not a sensible number leaves the size to the theme.
function cardScale(config) {
  const scale = Number(config?.scale);
  return scale >= 0.5 && scale <= 3 ? String(scale) : '';
}

// Pointers and bounding boxes are measured on the screen, what a card draws is
// in its own pixels: divide the first by this to get the second.
const zoomOf = (el) => el.currentCSSZoom || 1;

const HOUR_MS = 3600000;

/* ------------------------------------------------------------------------ */
/* 2. The Bastide style                                                     */
/* ------------------------------------------------------------------------ */

// Shared by every card. Colours come from the Home Assistant theme, except the
// accents, which themes can override with the --bastide-<colour> variables.
const BASE_STYLES = `
  ha-card {
    zoom: var(--bastide-scale, 1);
    --bc-orange: var(--bastide-orange, #ef6c00);
    --bc-blue: var(--bastide-blue, #0277bd);
    --bc-pink: var(--bastide-pink, #c2185b);
    --bc-violet: var(--bastide-violet, #5e35b1);
    --bc-teal: var(--bastide-teal, #00897b);
    --bc-yellow: var(--bastide-yellow, #a87900);
    --bc-green: var(--bastide-green, #2e7d32);
    --bc-steel: var(--bastide-steel, #45648f);
    --bc-on-accent: #ffffff;
    --bc-tint: 14%;
    --bc-surface: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  ha-card.dark, ha-card.hud {
    --bc-orange: var(--bastide-orange, #ffb74d);
    --bc-blue: var(--bastide-blue, #3aa8f0);
    --bc-pink: var(--bastide-pink, #ff5fa2);
    --bc-violet: var(--bastide-violet, #a68bff);
    --bc-teal: var(--bastide-teal, #2ee6c5);
    --bc-yellow: var(--bastide-yellow, #ffd84d);
    --bc-green: var(--bastide-green, #4ade80);
    --bc-steel: var(--bastide-steel, #8fb3e8);
    --bc-on-accent: #0b111c;
    --bc-tint: 20%;
  }
  .content {
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 16px;
    color: var(--primary-text-color);
  }
  .accent-orange { --accent: var(--bc-orange); }
  .accent-blue { --accent: var(--bc-blue); }
  .accent-pink { --accent: var(--bc-pink); }
  .accent-violet { --accent: var(--bc-violet); }
  .accent-teal { --accent: var(--bc-teal); }
  .accent-yellow { --accent: var(--bc-yellow); }
  .accent-green { --accent: var(--bc-green); }
  .accent-steel { --accent: var(--bc-steel); }
  .accent-neutral { --accent: var(--secondary-text-color); }
  button {
    font: inherit;
    color: inherit;
    background: none;
    border: 0;
    margin: 0;
    padding: 0;
    text-align: inherit;
    cursor: pointer;
  }
  button:focus-visible {
    outline: 2px solid var(--primary-color);
    outline-offset: 2px;
  }
  .icon {
    width: 36px;
    height: 36px;
    flex-shrink: 0;
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) var(--bc-tint), transparent);
    --mdc-icon-size: 20px;
  }
  .header {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .title {
    flex: 1;
    min-width: 0;
    font-size: 16px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .chip {
    display: inline-flex;
    align-items: center;
    box-sizing: border-box;
    min-height: 24px;
    padding: 4px 10px;
    border-radius: 999px;
    font-size: 12px;
    line-height: 16px;
    font-weight: 500;
    white-space: nowrap;
    background: var(--bc-surface);
  }
  button.chip:hover {
    background: color-mix(in srgb, var(--primary-text-color) 12%, transparent);
  }
  span.chip {
    cursor: default;
  }
  .status {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .headline {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 20px;
    line-height: 28px;
    font-weight: 500;
  }
  .dot {
    width: 10px;
    height: 10px;
    flex-shrink: 0;
    border-radius: 50%;
    background: var(--accent);
  }
  .reason, .setup {
    margin: 0;
    font-size: 14px;
    line-height: 20px;
    color: var(--secondary-text-color);
  }
  .list {
    display: flex;
    flex-direction: column;
    gap: 4px;
    padding-top: 12px;
    border-top: 1px solid var(--divider-color);
  }
  .row {
    display: flex;
    align-items: center;
    gap: 12px;
    min-height: 48px;
    margin: 0 -6px;
    padding: 0 6px;
    border-radius: 8px;
  }
  .row:hover {
    background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
  }
  .row:not(.active) .icon {
    color: var(--secondary-text-color);
    background: var(--bc-surface);
  }
  .text {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .name {
    font-size: 14px;
    line-height: 20px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .state {
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .value {
    font-size: 16px;
    font-weight: 500;
    white-space: nowrap;
  }
  .footer {
    padding-top: 12px;
    border-top: 1px solid var(--divider-color);
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .row-main {
    flex: 1;
    min-width: 0;
    min-height: 48px;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .toggle {
    flex-shrink: 0;
    min-width: 60px;
    min-height: 36px;
    padding: 0 12px;
    box-sizing: border-box;
    border: 2px solid var(--divider-color);
    border-radius: 999px;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .toggle.on {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--bc-on-accent);
  }

  /* HUD look, switched on by the Bastide theme. */
  ha-card.hud {
    border-radius: 0;
    clip-path: polygon(0 0, calc(100% - 18px) 0, 100% 18px, 100% 100%, 0 100%);
  }
  ha-card.hud .title,
  ha-card.hud .headline,
  ha-card.hud .name,
  ha-card.hud .value,
  ha-card.hud .chip,
  ha-card.hud .toggle {
    font-family: var(--ha-font-family-heading, inherit);
  }
  ha-card.hud .title,
  ha-card.hud .headline {
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  ha-card.hud .title { font-size: 20px; }
  ha-card.hud .headline { font-size: 26px; line-height: 30px; }
  ha-card.hud .name {
    font-size: 15px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  ha-card.hud .value {
    font-size: 20px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .chip,
  ha-card.hud .toggle {
    font-size: 13px;
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  ha-card.hud .icon,
  ha-card.hud .chip,
  ha-card.hud .toggle {
    border-radius: 0;
    transform: skewX(-12deg);
  }
  ha-card.hud .icon > *,
  ha-card.hud .chip > *,
  ha-card.hud .toggle > * {
    display: inline-block;
    transform: skewX(12deg);
  }
  ha-card.hud .dot {
    border-radius: 0;
    transform: rotate(45deg);
  }
  ha-card.hud .row { border-radius: 0; }
  ha-card.hud .list,
  ha-card.hud .footer { border-top-width: 2px; }

  .headline-icon {
    flex-shrink: 0;
    color: var(--accent);
    --mdc-icon-size: 26px;
  }
  .steps {
    display: flex;
    gap: 6px;
  }
  .step {
    width: 44px;
    height: 40px;
    box-sizing: border-box;
    border: 2px solid var(--divider-color);
    border-radius: 10px;
    font-size: 20px;
    font-weight: 600;
    line-height: 1;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .segmented {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
  }
  .seg {
    min-height: 36px;
    padding: 0 12px;
    box-sizing: border-box;
    border: 2px solid var(--divider-color);
    border-radius: 999px;
    font-size: 13px;
    font-weight: 600;
    color: var(--secondary-text-color);
  }
  .seg.active {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--bc-on-accent);
  }
  ha-card.hud .step,
  ha-card.hud .seg {
    border-radius: 0;
    transform: skewX(-12deg);
  }
  ha-card.hud .step > *,
  ha-card.hud .seg > * {
    display: inline-block;
    transform: skewX(12deg);
  }
  ha-card.hud .seg {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 14px;
    font-style: italic;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* HUD: the card title becomes a slanted tab in the card's colour. */
  ha-card.hud .header .icon { display: none; }
  ha-card.hud .header .title {
    flex: 0 1 auto;
    padding: 3px 16px;
    background: var(--accent);
    color: var(--bc-on-accent);
    transform: skewX(-12deg);
  }
  ha-card.hud .header .title > span {
    display: inline-block;
    transform: skewX(12deg);
  }
  ha-card.hud .header > .chip,
  ha-card.hud .header > .segmented { margin-left: auto; }

  /* HUD: a coloured edge that runs across the card on hover, and a light sweep. */
  ha-card.hud {
    position: relative;
    overflow: hidden;
  }
  .fx-edge {
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    width: 64px;
    height: 3px;
    background: var(--card-edge);
    pointer-events: none;
    transition: width 0.6s cubic-bezier(0.2, 0.7, 0.2, 1);
  }
  ha-card.hud:hover .fx-edge,
  ha-card.hud.compact .fx-edge { width: 100%; }
  .fx-sweep {
    position: absolute;
    top: 0;
    bottom: 0;
    left: 0;
    width: 18%;
    pointer-events: none;
    background: linear-gradient(90deg, transparent, rgba(243, 246, 251, 0.07), transparent);
    animation: bc-sweep 9s ease-in-out infinite;
  }
  ha-card.hud:hover .fx-sweep { animation-duration: 1.6s; }

  /* HUD: hover and press feedback. */
  ha-card.hud .toggle,
  ha-card.hud button.chip,
  ha-card.hud .step,
  ha-card.hud .seg {
    transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.2s ease;
  }
  ha-card.hud .toggle:hover,
  ha-card.hud button.chip:hover,
  ha-card.hud .step:hover,
  ha-card.hud .seg:hover {
    transform: skewX(-12deg) translateY(-2px);
    filter: brightness(1.2);
    box-shadow: 0 8px 18px -8px var(--accent, var(--primary-color));
  }
  ha-card.hud .toggle:active,
  ha-card.hud button.chip:active,
  ha-card.hud .step:active,
  ha-card.hud .seg:active {
    transform: skewX(-12deg) translateY(1px) scale(0.97);
    filter: brightness(1.35);
  }
  ha-card.hud .toggle.on {
    box-shadow: 0 0 14px -2px color-mix(in srgb, var(--accent) 70%, transparent);
  }
  ha-card.hud .row {
    transition: background-color 0.2s ease, padding-left 0.2s ease;
  }
  ha-card.hud .row:hover { padding-left: 12px; }

  /* Animations, only with the HUD look (theme variable bastide-fx: none turns them off). */
  @keyframes bc-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: none; } }
  @keyframes bc-pulse {
    0%, 100% { box-shadow: 0 0 6px 0 var(--glow); }
    50% { box-shadow: 0 0 22px 3px var(--glow); }
  }
  @keyframes bc-spin { to { transform: rotate(360deg); } }
  @keyframes bc-flicker {
    0%, 100% { transform: scale(1, 1); opacity: 1; }
    25% { transform: scale(1.07, 0.93); opacity: 0.82; }
    50% { transform: scale(0.94, 1.08); opacity: 1; }
    75% { transform: scale(1.04, 0.96); opacity: 0.9; }
  }
  @keyframes bc-sweep {
    0% { transform: translateX(-160%) skewX(-20deg); }
    55%, 100% { transform: translateX(620%) skewX(-20deg); }
  }
  @keyframes bc-blink { 0%, 100% { opacity: 1; } 50% { opacity: 0.3; } }
  @keyframes bc-glitch-a {
    0% { text-shadow: -4px 0 var(--bc-pink), 4px 0 var(--bc-blue); transform: translateX(-3px); }
    25% { text-shadow: 3px 0 var(--bc-pink), -3px 0 var(--bc-blue); transform: translateX(3px); }
    50%, 100% { text-shadow: none; transform: none; }
  }
  @keyframes bc-glitch-b {
    0% { text-shadow: -4px 0 var(--bc-pink), 4px 0 var(--bc-blue); transform: translateX(-3px); }
    25% { text-shadow: 3px 0 var(--bc-pink), -3px 0 var(--bc-blue); transform: translateX(3px); }
    50%, 100% { text-shadow: none; transform: none; }
  }
  ha-card.fx.enter .content { animation: bc-in 0.6s cubic-bezier(0.2, 0.7, 0.2, 1) both; }
  ha-card.fx .fx-pulse { animation: bc-pulse 2.4s ease-in-out infinite; }
  ha-card.fx .fx-spin { animation: bc-spin 1.4s linear infinite; }
  ha-card.fx .fx-flicker { animation: bc-flicker 0.8s ease-in-out infinite; transform-origin: 50% 90%; }
  ha-card.fx .fx-blink { animation: bc-blink 1.4s ease-in-out infinite; }
  ha-card.fx .fx-glitch-a { animation: bc-glitch-a 0.7s steps(3, end) both; }
  ha-card.fx .fx-glitch-b { animation: bc-glitch-b 0.7s steps(3, end) both; }

  /* No frame: what the card shows stands on the page by itself. */
  ha-card.plain {
    background: none;
    border: 0;
    box-shadow: none;
    clip-path: none;
    overflow: visible;
  }
  ha-card.plain .content { padding: 0; }

  /* As tall as the place the card was given in the dashboard. */
  ha-card.fit { height: 100%; }
  ha-card.fit .content {
    height: 100%;
    box-sizing: border-box;
  }

  /* Panels side by side, as tall as the card: thermostats, commands. */
  .panels {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
    gap: 12px;
  }
  .panel {
    min-width: 0;
    box-sizing: border-box;
    padding: 12px 14px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
    color: var(--primary-text-color);
    background: var(--ha-card-background, var(--card-background-color));
    border: 1px solid var(--divider-color);
    border-top: 3px solid var(--divider-color);
    border-radius: 12px;
  }
  ha-card:not(.plain) .panel { background: var(--bc-surface); }
  .panel.active { border-top-color: var(--accent); }
  ha-card.hud .panel {
    border-width: 3px 0 0;
    border-radius: 0;
    clip-path: polygon(0 0, calc(100% - 13px) 0, 100% 13px, 100% 100%, 0 100%);
  }

  /* A small corner marks what opens in large when tapped. */
  .corner {
    position: absolute;
    right: 6px;
    bottom: 6px;
    width: 13px;
    height: 13px;
    background: var(--accent);
    clip-path: polygon(100% 0, 100% 100%, 0 100%);
  }
  ha-card.expands, .expands { position: relative; cursor: pointer; }
  ha-card:not(.fx) .fx-sweep { display: none; }
  @media (prefers-reduced-motion: reduce) {
    ha-card *, ha-card { animation: none !important; transition: none !important; }
    .fx-sweep { display: none; }
  }
`;

// HTML building blocks. Cards assemble these instead of writing their own
// markup, which keeps every card of the pack looking the same. Every text is
// escaped here; icons are `mdi:` names chosen by the cards.
const ui = {
  // A small rounded value. With an entity it is a button that opens the
  // entity's details, where the value can be changed.
  chip({ entityId, text, label }) {
    const named = label ? ` title="${escapeHtml(label)}"` : '';
    const inner = `<span>${escapeHtml(text)}</span>`;
    if (!entityId) return `<span class="chip"${named}>${inner}</span>`;
    const spoken = label ? ` aria-label="${escapeHtml(label)}"` : '';
    return `<button type="button" class="chip" data-entity="${escapeHtml(entityId)}"${named}${spoken}>${inner}</button>`;
  },

  // A row with an on/off switch on the right. Tapping the row opens the
  // entity's details; tapping the switch toggles it.
  toggleRow({ entityId, icon, name, state, value, accent = 'neutral', active = false, toggle }) {
    const switchHtml = toggle
      ? `<button type="button" class="toggle${toggle.on ? ' on' : ''}" aria-pressed="${toggle.on ? 'true' : 'false'}"
           aria-label="${escapeHtml(toggle.label)}" ${ui.action('homeassistant.toggle', { entity_id: entityId })}>
           <span>${toggle.on ? 'ON' : 'OFF'}</span></button>`
      : '';
    return `
      <div class="row accent-${accent}${active ? ' active' : ''}">
        <button type="button" class="row-main" data-entity="${escapeHtml(entityId)}">
          <span class="icon"><ha-icon icon="${escapeHtml(icon)}"></ha-icon></span>
          <span class="text">
            <span class="name">${escapeHtml(name)}</span>
            ${state ? `<span class="state">${escapeHtml(state)}</span>` : ''}
          </span>
          ${value ? `<span class="value">${escapeHtml(value)}</span>` : ''}
        </button>
        ${switchHtml}
      </div>`;
  },

  // Attributes that make a button call a Home Assistant action when tapped.
  action(service, data) {
    return `data-service="${escapeHtml(service)}" data-data="${escapeHtml(JSON.stringify(data))}"`;
  },

  header({ icon, title, accent = 'neutral', chip, extra = '' }) {
    return `
      <div class="header accent-${accent}">
        <span class="icon"><ha-icon icon="${icon}"></ha-icon></span>
        ${title ? `<span class="title"><span>${escapeHtml(title)}</span></span>` : ''}
        ${extra}
        ${chip ? ui.chip(chip) : ''}
      </div>`;
  },

  // `icon` replaces the dot; `iconFx` animates it (fx-spin, fx-flicker).
  status({ headline, reason, accent = 'neutral', icon, iconFx = '' }) {
    const mark = icon
      ? `<ha-icon class="headline-icon ${iconFx}" icon="${escapeHtml(icon)}"></ha-icon>`
      : '<span class="dot"></span>';
    return `
      <div class="status accent-${accent}">
        <div class="headline">${mark}<span>${escapeHtml(headline)}</span></div>
        ${reason ? `<p class="reason">${escapeHtml(reason)}</p>` : ''}
      </div>`;
  },

  // Plus and minus buttons that change a thermostat's target. With a `value`,
  // the target is written between them, and the card lays the three out.
  steps({ entityId, target, step = 0.5, labels, value, caption = '' }) {
    const button = (delta, sign, label) => `
      <button type="button" class="step" aria-label="${escapeHtml(label)}"
        ${ui.action('climate.set_temperature', { entity_id: entityId, temperature: Number((Math.round((target + delta) / step) * step).toFixed(2)) })}>
        <span>${sign}</span></button>`;
    if (value) return `${button(-step, '−', labels.down)}<span class="column-value">${caption ? `<small>${escapeHtml(caption)}</small>` : ''}${escapeHtml(value)}</span>${button(step, '+', labels.up)}`;
    return `<div class="steps">${button(-step, '−', labels.down)}${button(step, '+', labels.up)}</div>`;
  },

  // A named row of buttons, the chosen one lit. Each item has a `text` or an
  // `icon`, a `label` when the text does not say enough, and its `action`.
  options({ label, items }) {
    const buttons = items.map(({ text = '', icon, label: spoken, active = false, action }) => `
      <button type="button" class="seg${active ? ' active' : ''}" aria-pressed="${active ? 'true' : 'false'}"
        ${spoken ? `aria-label="${escapeHtml(spoken)}"` : ''} ${action}><span>${icon ? `<ha-icon icon="${escapeHtml(icon)}"></ha-icon>` : ''}${escapeHtml(text)}</span></button>`).join('');
    return `
      <div class="options" role="group" aria-label="${escapeHtml(label)}">
        <span class="options-label">${escapeHtml(label)}</span>
        <div class="options-row">${buttons}</div>
      </div>`;
  },

  row({ entityId, icon, name, state, value, accent = 'neutral', active = false }) {
    return `
      <button type="button" class="row accent-${accent}${active ? ' active' : ''}" data-entity="${escapeHtml(entityId)}">
        <span class="icon"><ha-icon icon="${icon}"></ha-icon></span>
        <span class="text">
          <span class="name">${escapeHtml(name)}</span>
          <span class="state">${escapeHtml(state)}</span>
        </span>
        ${value ? `<span class="value">${escapeHtml(value)}</span>` : ''}
      </button>`;
  },

  list(rows) {
    return `<div class="list">${rows.join('')}</div>`;
  },

  footer({ entityId, text }) {
    return `<button type="button" class="footer" data-entity="${escapeHtml(entityId)}">${escapeHtml(text)}</button>`;
  },

  setup(text) {
    return `<p class="setup">${escapeHtml(text)}</p>`;
  },
};

/* ------------------------------------------------------------------------ */
/* 2b. Cards that open in large                                             */
/* ------------------------------------------------------------------------ */

// Size of the panel in the pixels of the card, before its `scale`: at least
// this, up to a little more when the cards around it leave the room.
const EXPANDED_SIZE = { large: { min: [880, 400], max: [960, 480] }, small: { min: [331, 194], max: [400, 230] } };
const SCREEN_MARGIN = 8;

const EXPANDED_STYLES = `
  .expanded {
    position: fixed;
    inset: auto;
    z-index: 8;
    max-width: none;
    max-height: none;
    margin: 0;
    padding: 0;
    border: 0;
    box-sizing: border-box;
    overflow: hidden;
    outline: none;
    border-radius: var(--ha-card-border-radius, 12px);
    background: var(--primary-background-color);
    color: var(--primary-text-color);
    user-select: none;
  }
  .expanded.hud { border-radius: 0; }
  .expanded.floating { box-shadow: 0 0 0 1px var(--divider-color), 0 12px 48px rgba(0, 0, 0, 0.45); }
  .expanded button { touch-action: manipulation; }
  ha-card.open {
    width: 100%;
    height: 100%;
    box-sizing: border-box;
  }
  ha-card.open .fx-edge { width: 100%; }
  ha-card.open .content {
    height: 100%;
    box-sizing: border-box;
    padding: 18px 20px 20px;
    gap: 13px;
  }
  .open-head {
    min-height: 43px;
    flex-shrink: 0;
    display: flex;
    align-items: center;
    gap: 17px;
  }
  .open-head > .header, .open-head > .segmented { flex: 1; min-width: 0; }
  .open-head > .segmented { padding-left: 6px; gap: 8px; }
  .open-body {
    flex: 1;
    min-height: 0;
    display: grid;
    gap: 31px;
  }
  .open-note {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 17px;
    color: var(--secondary-text-color);
  }
  ha-card.open .seg {
    min-height: 43px;
    padding: 0 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 15px;
    color: var(--primary-text-color);
    background: var(--bc-surface);
    --mdc-icon-size: 19px;
  }
  ha-card.open .seg > span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    white-space: nowrap;
  }
  ha-card.open .seg.active { background: var(--accent); color: var(--bc-on-accent); }
  ha-card.open .open-close {
    flex-shrink: 0;
    margin-right: 8px;
    padding: 0 16px;
    background: none;
    border-color: var(--primary-text-color);
    --mdc-icon-size: 21px;
  }
  ha-card.open .open-head .segmented .seg { min-width: 100px; padding: 0 14px; }
  ha-card.open .step { background: var(--bc-surface); }
  .options {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 3px;
  }
  .options-label {
    font-size: 13px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .options-row {
    display: flex;
    gap: 7px;
    padding: 0 5px;
  }
  .options-row .seg { flex: 1 1 auto; min-width: 36px; }
  ha-card.open .volume { gap: 11px; padding: 0 6px; }
  ha-card.open .volume .step { width: 54px; height: 43px; --mdc-icon-size: 23px; }
  ha-card.open .volume .cell { height: 23px; }
  ha-card.hud.open .header .title { font-size: 23px; line-height: 28px; padding: 5px 17px; }
  ha-card.hud.open .seg { font-size: 15px; font-weight: 800; letter-spacing: 0.04em; }
  ha-card.hud.open .open-head .seg { font-size: 18px; }
  ha-card.hud.open .open-close { font-size: 17px; }

  /* On a phone, or in a low window: one column that scrolls. */
  .expanded.tight .open-body {
    margin: 0 -8px;
    padding: 0 8px;
    overflow: hidden auto;
    overscroll-behavior: contain;
  }
  .expanded.narrow .open-body { display: flex; flex-direction: column; gap: 20px; }
  .expanded.narrow .open-body > * { flex-shrink: 0; }
  .expanded.narrow ha-card.open .content { padding: 14px 14px 16px; }
  .expanded.narrow .open-head { gap: 8px; align-items: flex-start; }
  .expanded.narrow .open-head .header { flex-wrap: wrap; }
  .expanded.narrow ha-card.open .open-close { margin-right: 4px; padding: 0 10px; }
  .expanded.narrow .open-close .close-text { display: none; }
  .expanded.narrow ha-card.open .open-head .segmented .seg { min-width: 0; }
  .expanded.narrow .options-row { flex-wrap: wrap; }
  /* On a tablet held upright, the two columns stay, closer together. */
  .expanded.medium .open-body { gap: 18px; }
  .expanded.medium .options-row { gap: 4px; padding: 0 4px; }
  .expanded.medium ha-card.open .options-row .seg { min-width: fit-content; padding: 0 6px; }
  .expanded.narrow .side-scroll { overflow-x: auto; overscroll-behavior: contain; }
  .expanded.small ha-card.open .content { padding: 15px 15px 14px; }
`;

const cornerHtml = (card, accent) => `
  <button type="button" class="corner accent-${accent}" aria-label="${escapeHtml(card.t('expanded.open'))}"></button>`;

// With `expand: true`, a tap on a card opens it in large, over the cards around
// it. There is one panel at a time on the page. It is drawn inside its card, so
// it gets the theme of the view, and shown above everything else.
const expanded = {
  // Every card that can open on this page: together, they set the place.
  cards: new Set(),
  card: null,

  open(card, { view = {}, small = false }, from) {
    this.close();
    const el = document.createElement('div');
    el.setAttribute('popover', 'manual');
    el.setAttribute('role', 'dialog');
    el.tabIndex = -1;
    el.innerHTML = `
      <style>${EXPANDED_STYLES}${card.constructor.expandedStyles}</style>
      <ha-card><span class="fx-edge"></span><div class="content"></div></ha-card>`;
    Object.assign(this, { card, view, small, el, html: '', touched: Date.now() });
    card.shadowRoot.appendChild(el);
    // Older browsers without popovers still show the panel, as a fixed box.
    el.showPopover?.();
    this.place();
    this.update();
    if (this.card !== card) return;
    el.focus({ preventScroll: true });
    this._unfold(from);
    this.onTouch = (ev) => {
      if (ev.composedPath().includes(el)) this.touched = Date.now();
      else this.close();
    };
    this.onKey = (ev) => {
      this.touched = Date.now();
      if (ev.key !== 'Escape') return;
      ev.stopPropagation();
      this.close(true);
    };
    this.onResize = () => this.place();
    window.addEventListener('pointerdown', this.onTouch, { capture: true, passive: true });
    window.addEventListener('wheel', this.onTouch, { capture: true, passive: true });
    window.addEventListener('keydown', this.onKey, { capture: true });
    window.addEventListener('resize', this.onResize);
    // Left open, it folds back by itself, unless the card asks it to stay.
    this.timer = setInterval(() => {
      const minutes = toNumber(this.card._config.expand_minutes) ?? 1;
      if (minutes > 0 && Date.now() - this.touched >= minutes * 60000) this.close();
    }, 1000);
  },

  close(refocus = false) {
    if (!this.card) return;
    const { card, el } = this;
    this.card = null;
    this.el = null;
    clearInterval(this.timer);
    window.removeEventListener('pointerdown', this.onTouch, { capture: true });
    window.removeEventListener('wheel', this.onTouch, { capture: true });
    window.removeEventListener('keydown', this.onKey, { capture: true });
    window.removeEventListener('resize', this.onResize);
    el.remove();
    if (refocus) card.shadowRoot.querySelector('.corner')?.focus({ preventScroll: true });
  },

  // Draws the panel again when what it shows has changed, and only then: a
  // button replaced under a finger would miss the tap. What carries `data-keep`
  // moves over to the new drawing, and lists stay where they were scrolled.
  update() {
    const { card, view, el } = this;
    if (!card) return;
    const content = card.expandedContent(view);
    if (!content) {
      this.close();
      return;
    }
    const { title, head, body, accent = card.edgeAccent() } = content;
    const frame = el.querySelector('ha-card');
    el.className = ['expanded', card._hud ? 'hud' : '', ...this.fit].filter(Boolean).join(' ');
    el.setAttribute('aria-label', title);
    frame.className = ['open', card._hass.themes?.darkMode ? 'dark' : '', card._hud ? 'hud' : '', card._fx ? 'fx' : ''].filter(Boolean).join(' ');
    frame.style.setProperty('--card-edge', `var(--bc-${edgeColour(accent)})`);
    frame.style.setProperty('--bastide-scale', cardScale(card._config));
    const close = `
      <button type="button" class="seg open-close" data-local="close-expanded" aria-label="${escapeHtml(card.t('expanded.close'))}">
        <span><ha-icon icon="mdi:close"></ha-icon>${this.small ? '' : `<span class="close-text">${escapeHtml(card.t('expanded.close'))}</span>`}</span></button>`;
    const html = `<div class="open-head">${head}${close}</div>${body}`;
    if (html !== this.html) {
      this.html = html;
      const place = frame.querySelector('.content');
      const kept = new Map([...place.querySelectorAll('[data-keep]')].map((node) => [node.dataset.keep, node]));
      const scrolls = [...place.querySelectorAll('.open-body, .side-scroll')].map((node) => [node.scrollLeft, node.scrollTop]);
      const focused = [...place.querySelectorAll('button')].indexOf(card.shadowRoot.activeElement);
      place.innerHTML = html;
      for (const node of place.querySelectorAll('[data-keep]')) {
        const old = kept.get(node.dataset.keep);
        if (old) node.replaceWith(old);
      }
      place.querySelectorAll('.open-body, .side-scroll').forEach((node, i) => {
        if (scrolls[i]) [node.scrollLeft, node.scrollTop] = scrolls[i];
      });
      if (focused >= 0) place.querySelectorAll('button')[focused]?.focus({ preventScroll: true });
    }
    card.expandedDrawn(el);
  },

  // Over the cards that can open, when they leave enough room: on a wall
  // display, what is around them stays in sight. Otherwise around their middle.
  place() {
    const { card, small, el } = this;
    const frame = card.shadowRoot.querySelector('ha-card');
    const scale = Number(getComputedStyle(frame).zoom) || 1;
    const screen = {
      left: SCREEN_MARGIN, top: SCREEN_MARGIN, right: window.innerWidth - SCREEN_MARGIN, bottom: window.innerHeight - SCREEN_MARGIN,
    };
    const within = (box) => ({
      left: Math.max(box.left, screen.left),
      top: Math.max(box.top, screen.top),
      right: Math.min(box.right, screen.right),
      bottom: Math.min(box.bottom, screen.bottom),
    });
    const boxes = [...this.cards]
      .filter((item) => item.isConnected)
      .map((item) => item.getBoundingClientRect())
      .filter((box) => box.width && box.height);
    const area = within({
      left: Math.min(...boxes.map((box) => box.left)),
      top: Math.min(...boxes.map((box) => box.top)),
      right: Math.max(...boxes.map((box) => box.right)),
      bottom: Math.max(...boxes.map((box) => box.bottom)),
    });
    const base = small ? within(frame.getBoundingClientRect()) : area;
    const { min, max } = EXPANDED_SIZE[small ? 'small' : 'large'];
    const clamp = (value, low, high) => Math.min(Math.max(value, low), high);
    const narrow = screen.right - screen.left < min[0] * scale * 0.8;
    const width = Math.min(clamp(base.right - base.left, min[0] * scale, max[0] * scale), screen.right - screen.left);
    const height = Math.min(
      narrow && !small ? Infinity : clamp(base.bottom - base.top, min[1] * scale, max[1] * scale),
      screen.bottom - screen.top,
    );
    const fits = area.right - area.left >= width - 1 && area.bottom - area.top >= height - 1;
    const bounds = fits ? area : screen;
    const left = clamp((base.left + base.right - width) / 2, bounds.left, Math.max(bounds.left, bounds.right - width));
    const top = clamp((base.top + base.bottom - height) / 2, bounds.top, Math.max(bounds.top, bounds.bottom - height));
    const covers = fits && Math.abs(area.right - area.left - width) < 2 && Math.abs(area.bottom - area.top - height) < 2;
    this.fit = [
      small ? 'small' : '',
      covers ? '' : 'floating',
      narrow && !small ? 'narrow' : '',
      !narrow && !small && width < min[0] * scale - 1 ? 'medium' : '',
      narrow || height < min[1] * scale - 1 ? 'tight' : '',
    ];
    Object.assign(el.style, { left: `${left}px`, top: `${top}px`, width: `${width}px`, height: `${height}px` });
    el.className = ['expanded', card._hud ? 'hud' : '', ...this.fit].filter(Boolean).join(' ');
  },

  // It grows out of what was tapped.
  _unfold(from) {
    const { card, el } = this;
    if (!card._fx || !from || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const end = el.getBoundingClientRect();
    const start = from.getBoundingClientRect();
    const inset = (value, size) => `${Math.min(Math.max(value, 0), size).toFixed(1)}px`;
    const clip = [
      inset(start.top - end.top, end.height),
      inset(end.right - start.right, end.width),
      inset(end.bottom - start.bottom, end.height),
      inset(start.left - end.left, end.width),
    ].join(' ');
    const margin = el.classList.contains('floating') ? '-60px' : '0px';
    el.animate([{ clipPath: `inset(${clip})` }, { clipPath: `inset(${margin})` }], { duration: 260, easing: 'ease-out' });
  },
};

/* ------------------------------------------------------------------------ */
/* 3. BastideCard, the base class                                           */
/* ------------------------------------------------------------------------ */

// The palette colour behind an accent: cards also name a few after what they show.
const edgeColour = (accent) => ({ hp: 'blue', boiler: 'orange', neutral: 'steel' }[accent] || accentName(accent));

// Handles what every card needs: configuration, redrawing only when one of
// its entities changes, light and dark themes, and opening an entity's
// details when a row is tapped. A card only says which entities it watches
// (watchedEntities) and what it shows (renderContent).
class BastideCard extends HTMLElement {
  static get styles() {
    return '';
  }

  // Added when the card opens in large.
  static get expandedStyles() {
    return '';
  }

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
    this._config = null;
    this._hass = null;
    this._seen = new Map();
    this._renderKey = '';
    this.shadowRoot.addEventListener('click', (ev) => {
      const target = ev.target.closest('[data-local], [data-service], [data-entity]');
      const { local, service, entity } = target?.dataset || {};
      const inside = Boolean(ev.target.closest('.expanded'));
      // A card that opens in large does so wherever it is tapped, except on the
      // buttons that act by themselves.
      if (!inside && !service && (!local || local === 'expand') && this._hass && this._config && !this.preview) {
        const opening = this.expansion(entity, ev.target);
        if (opening) {
          expanded.open(opening.card || this, opening, ev.target.closest('.panel, .tile, .row, .now') || this.shadowRoot.querySelector('ha-card'));
          return;
        }
      }
      if (!target) return;
      if (local === 'close-expanded') {
        expanded.close(true);
        return;
      }
      // `data-local` actions stay inside the card (a period, a view to open).
      if (local) {
        this.onLocal(local, target, ev);
        return;
      }
      if (service && this._hass) {
        const [domain, name] = service.split('.');
        let data = {};
        try {
          data = JSON.parse(target.dataset.data || '{}');
        } catch (err) {
          data = {};
        }
        this._hass.callService(domain, name, data);
        return;
      }
      if (inside) expanded.close();
      fireMoreInfo(this, entity);
    });
  }

  // The theme is only readable once the card is on the page.
  connectedCallback() {
    this._renderKey = '';
    this._render();
    this.syncData();
  }

  disconnectedCallback() {
    expanded.cards.delete(this);
    if (expanded.card === this) expanded.close();
  }

  setConfig(config) {
    if (!config || typeof config !== 'object') {
      throw new Error('Invalid configuration');
    }
    this._config = { ...config };
    this._renderKey = '';
    this._render();
    this.syncData();
  }

  set hass(hass) {
    this._hass = hass;
    lastHass = hass;
    this.syncData();
    if (this._hasChanged()) this._render();
  }

  // For cards that show more than states, such as forecasts: called with every
  // new `hass` or configuration, and when the card comes back on the page.
  syncData() {}

  getCardSize() {
    return 6;
  }

  getGridOptions() {
    return { columns: 12, min_columns: 6 };
  }

  watchedEntities() {
    return [];
  }

  renderContent() {
    return '';
  }

  t(key, vars) {
    return translate(this._hass, key, vars);
  }

  _currentKey() {
    const hass = this._hass;
    return [
      languageOf(hass),
      hass.themes?.darkMode ? 'dark' : 'light',
      hass.themes?.theme || '',
      hass.locale?.number_format || '',
    ].join('|');
  }

  // Home Assistant sends a new `hass` on every state change in the house:
  // only redraw when something this card shows has changed.
  _hasChanged() {
    if (!this._config || !this._hass) return false;
    if (this._currentKey() !== this._renderKey) return true;
    return this.watchedEntities().some((id) => this._seen.get(id) !== this._hass.states[id]);
  }

  // The accent of the coloured edge at the top of the card, in the HUD look.
  edgeAccent() {
    return 'orange';
  }

  // Extra classes for ha-card; `plain` drops the card background and frame.
  cardClasses() {
    return [];
  }

  onLocal() {}

  // What a tap opens in large, with `expand: true`: `{ view }`, plus `small` for
  // a small panel and `card` when another card shows it. Nothing when the tap
  // keeps its usual meaning. `view` is what the panel remembers while open.
  expansion() {
    return null;
  }

  // True when the whole card opens, wherever it is tapped.
  expandsWhole() {
    return false;
  }

  // The panel: `{ title, head, body, accent }`, or nothing to close it.
  expandedContent() {
    return null;
  }

  // Called each time the panel has been brought up to date.
  expandedDrawn() {}

  _render() {
    if (!this._config || !this._hass) return;
    const hass = this._hass;
    this._renderKey = this._currentKey();
    this._seen = new Map(this.watchedEntities().map((id) => [id, hass.states[id]]));
    // `_hud` and `_fx` are read by the cards while they render.
    this._hud = this.isConnected && themeVar(this, 'bastide-style') === 'hud';
    this._fx = this._hud && themeVar(this, 'bastide-fx') !== 'none';
    if (this._hud) loadHudFonts(this);
    // The entrance animation only plays the first time the card is drawn.
    const enter = this._fx && !this._entered;
    if (this.isConnected) this._entered = true;
    if (this._config.expand && this.isConnected) expanded.cards.add(this);
    else expanded.cards.delete(this);
    const whole = this.expandsWhole();
    const extra = [...this.cardClasses(), whole ? 'expands' : ''].filter(Boolean);
    const classes = [
      hass.themes?.darkMode ? 'dark' : '',
      this._hud ? 'hud' : '',
      this._fx ? 'fx' : '',
      enter ? 'enter' : '',
      ...extra,
    ].filter(Boolean).join(' ');
    const content = this.renderContent() + (whole ? cornerHtml(this, this.edgeAccent()) : '');
    const edge = edgeColour(this.edgeAccent());
    const chrome = this._hud && !extra.includes('plain') ? '<span class="fx-edge"></span><span class="fx-sweep"></span>' : '';
    // A new ha-card is empty, so zero pixels tall, until Home Assistant has
    // drawn its frame. Measuring anything before that makes the page shorter
    // and sends it back to the top: keep the frame, only replace what is inside.
    const frame = this.shadowRoot.querySelector('ha-card');
    if (frame && Boolean(chrome) === Boolean(frame.querySelector('.fx-edge'))) {
      frame.className = classes;
      frame.style.setProperty('--card-edge', `var(--bc-${edge})`);
      frame.style.setProperty('--bastide-scale', cardScale(this._config));
      frame.querySelector('.content').innerHTML = content;
      if (expanded.card === this) expanded.update();
      return;
    }
    if (expanded.card === this) expanded.close();
    this.shadowRoot.innerHTML = `
      <style>${BASE_STYLES}${this.constructor.styles}</style>
      <ha-card class="${classes}" style="--card-edge: var(--bc-${edge})">
        ${chrome}
        <div class="content">${content}</div>
      </ha-card>`;
    this.shadowRoot.querySelector('ha-card').style.setProperty('--bastide-scale', cardScale(this._config));
  }
}

/* ------------------------------------------------------------------------ */
/* 4a. Climate card                                                         */
/* ------------------------------------------------------------------------ */

const CLIMATE_DEFAULTS = { switch_over: 5, gauge_min: -10, gauge_max: 25 };

// Reads one heat pump or boiler. Climate entities give their mode, current
// action and temperatures; switches and booleans only say on or off.
function readSource(hass, entityId, kind) {
  const source = {
    entityId, kind, name: entityId, mode: 'missing', heats: false, cools: false, target: null, current: null,
  };
  const stateObj = hass.states[entityId];
  if (!stateObj) return source;

  const attrs = stateObj.attributes || {};
  const state = stateObj.state;
  source.name = attrs.friendly_name || entityId;
  if (!isUsable(stateObj)) {
    source.mode = 'unavailable';
    return source;
  }

  if (!entityId.startsWith('climate.')) {
    source.mode = state === 'on' ? 'heating' : 'off';
    source.heats = state === 'on';
    return source;
  }

  source.current = toNumber(attrs.current_temperature);
  source.target = toNumber(attrs.temperature);
  source.step = toNumber(attrs.target_temp_step) || 0.5;
  if (state === 'off') {
    source.mode = 'off';
    return source;
  }

  const action = attrs.hvac_action;
  if (action === 'heating' || action === 'preheating' || action === 'defrosting') source.mode = 'heating';
  else if (action === 'cooling') source.mode = 'cooling';
  else if (action === 'drying') source.mode = 'drying';
  else if (action === 'fan') source.mode = 'fan';
  else if (action === 'idle' || action === 'off') source.mode = 'standby';
  else source.mode = { heat: 'heating', cool: 'cooling', dry: 'drying', fan_only: 'fan' }[state] || 'on';

  // `heats` / `cools` describe the mode the source is set to, not whether it
  // is blowing right now: a heat pump in heat mode that reached its target
  // is still the heat source in use.
  const coolingNow = source.mode === 'cooling' || source.mode === 'drying';
  if (state === 'heat') source.heats = true;
  else if (state === 'cool' || state === 'dry') source.cools = true;
  else if (state === 'heat_cool' || state === 'auto') {
    if (coolingNow) source.cools = true;
    else if (source.mode !== 'fan') source.heats = true;
  }
  return source;
}

function sourceStatus(hass, source, unit) {
  const label = translate(hass, `climate.${source.mode}`);
  const showsTarget = ['heating', 'standby', 'on', 'cooling'].includes(source.mode) && source.target !== null;
  if (!showsTarget) return label;
  return translate(hass, 'climate.with_target', {
    status: label,
    target: formatTemperature(hass, source.target, unit),
  });
}

// The heat pumps take the blue accent and the boilers the orange one, unless
// a theme sets its own colours for them.
const CLIMATE_STYLES = `
  .content {
    --bc-hp: var(--bastide-heat-pump-color, var(--bc-blue));
    --bc-boiler: var(--bastide-boiler-color, var(--bc-orange));
    --bc-zone: 35%;
  }
  ha-card.dark .content {
    --bc-zone: 50%;
  }
  .accent-hp { --accent: var(--bc-hp); }
  .accent-boiler { --accent: var(--bc-boiler); }
  .gauge {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .gauge-scale {
    display: flex;
    flex-direction: column;
    gap: 6px;
  }
  .gauge-value {
    position: relative;
    height: 20px;
  }
  .gauge-value span {
    position: absolute;
    top: 0;
    transform: translateX(-50%);
    white-space: nowrap;
    font-size: 13px;
    line-height: 20px;
    font-weight: 500;
  }
  .gauge-bar {
    position: relative;
    display: flex;
    height: 10px;
  }
  .zone-boiler {
    border-radius: 5px 0 0 5px;
    background: color-mix(in srgb, var(--bc-boiler) var(--bc-zone), transparent);
  }
  .zone-band {
    background: linear-gradient(
      to right,
      color-mix(in srgb, var(--bc-boiler) var(--bc-zone), transparent),
      color-mix(in srgb, var(--bc-hp) var(--bc-zone), transparent)
    );
  }
  .zone-hp {
    flex: 1;
    border-radius: 0 5px 5px 0;
    background: color-mix(in srgb, var(--bc-hp) var(--bc-zone), transparent);
  }
  .threshold {
    position: absolute;
    top: -4px;
    width: 2px;
    height: 18px;
    margin-left: -1px;
    background: var(--primary-text-color);
  }
  .marker {
    position: absolute;
    top: -3px;
    width: 16px;
    height: 16px;
    margin-left: -8px;
    box-sizing: border-box;
    border-radius: 50%;
    background: var(--primary-text-color);
    border: 3px solid var(--ha-card-background, var(--card-background-color, #fff));
  }
  /* Laid out in a row, so the threshold chips never cover the zone names,
     however narrow the card: the spacers only push them towards the band. */
  .gauge-labels {
    display: flex;
    align-items: center;
    gap: 8px;
    min-height: 28px;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .zone-label {
    white-space: nowrap;
  }
  .spacer {
    flex-basis: 0;
    min-width: 0;
  }
  .thresholds {
    display: flex;
    gap: 4px;
    color: var(--primary-text-color);
  }
  .header { flex-wrap: wrap; }

  /* Segmented gauge (HUD look): one cell per degree. */
  .gauge-cells {
    display: flex;
    gap: 3px;
    height: 16px;
  }
  .cell { flex: 1; transform: skewX(-14deg); }
  .cell-boiler { background: color-mix(in srgb, var(--bc-boiler) 40%, transparent); }
  .cell-band { background: color-mix(in srgb, var(--primary-text-color) 18%, transparent); }
  .cell-hp { background: color-mix(in srgb, var(--bc-hp) 40%, transparent); }
  .cell.current { background: var(--primary-text-color); }
  ha-card.hud .gauge-value span {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 18px;
    font-style: italic;
    font-weight: 800;
  }

  /* Tiles layout: one tile per heat pump, a strip per boiler. */
  .tiles {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
  }
  .tile {
    display: flex;
    flex-direction: column;
    gap: 10px;
    padding: 14px;
    border-radius: 12px;
    background: var(--bc-surface);
    border-top: 4px solid var(--divider-color);
    transition: transform 0.2s ease, box-shadow 0.25s ease;
  }
  .tile.active { border-top-color: var(--accent); }
  .tile-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .tile-name {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
  }
  .tile-mode {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    font-size: 12px;
    font-weight: 600;
    color: var(--secondary-text-color);
    --mdc-icon-size: 16px;
  }
  .tile.active .tile-mode { color: var(--accent); }
  .tile-temp {
    font-size: 40px;
    line-height: 44px;
    font-weight: 600;
  }
  .tile-unit {
    font-size: 20px;
    color: var(--secondary-text-color);
  }
  .tile-bottom {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
  }
  .tile-target {
    font-size: 13px;
    color: var(--secondary-text-color);
  }
  .tile-target strong {
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .strip {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 12px;
    padding: 12px 14px;
    border-radius: 12px;
    background: var(--bc-surface);
    border-top: 4px solid var(--divider-color);
  }
  .strip.active { border-top-color: var(--accent); }
  .strip:not(.active) .icon {
    color: var(--secondary-text-color);
    background: var(--bc-surface);
  }
  .strip-text {
    flex: 1;
    min-width: 160px;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  ha-card.hud .tile,
  ha-card.hud .strip { border-radius: 0; }
  ha-card.hud .tile-name {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  ha-card.hud .tile-mode {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 14px;
    font-style: italic;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
  ha-card.hud .tile-temp {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 52px;
    line-height: 52px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .tile:hover {
    transform: translateY(-4px);
    box-shadow: 0 16px 30px -16px var(--accent);
  }

  /* Columns layout: room and mode, large temperature, target between the buttons. */
  .panels.columns { grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); }
  .column-top {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
  }
  .column-top .tile-name {
    max-width: 100%;
    font-size: 18px;
    line-height: 26px;
  }
  .panel.active .tile-mode { color: var(--accent); }
  .column-temp {
    font-size: 60px;
    line-height: 70px;
    font-weight: 600;
    white-space: nowrap;
  }
  .column-temp .tile-unit { font-size: 30px; }
  .column-target {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 7px;
    font-size: 14px;
    line-height: 17px;
    color: var(--secondary-text-color);
  }
  .column-steps {
    align-self: stretch;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  .column-steps .step {
    width: 40px;
    height: 54px;
    flex-shrink: 0;
    font-size: 26px;
    color: var(--primary-text-color);
    background: var(--bc-surface);
  }
  .column-value {
    font-size: 22px;
    line-height: 28px;
    font-weight: 600;
    white-space: nowrap;
    color: var(--primary-text-color);
  }
  ha-card.hud .column-top .tile-name { font-size: 22px; letter-spacing: 0.06em; }
  ha-card.hud .column-top .tile-mode { font-size: 16px; }
  ha-card.hud .column-temp {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 74px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .column-value {
    font-family: var(--ha-font-family-heading, inherit);
    font-weight: 700;
  }

  /* Shorter columns: "Target" moves between the buttons, above its value. */
  ha-card.compact .columns .panel { padding: 8px 14px 11px; gap: 4px; }
  ha-card.compact .column-top { gap: 0; }
  ha-card.compact .column-top .tile-name { font-size: 16px; line-height: 24px; }
  ha-card.compact .column-top .tile-mode { line-height: 18px; }
  ha-card.compact .column-temp { font-size: 52px; line-height: 60px; }
  ha-card.compact .column-steps { padding: 0 4px; }
  ha-card.compact .column-steps .step { width: 38px; height: 48px; }
  ha-card.compact .column-value { line-height: 25px; text-align: center; }
  .column-value small {
    display: block;
    font-family: var(--ha-font-family-body, inherit);
    font-size: 12px;
    line-height: 15px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  ha-card.hud.compact .column-top .tile-name { font-size: 21px; }
  ha-card.hud.compact .column-top .tile-mode { font-size: 14px; }
  ha-card.hud.compact .column-temp { font-size: 66px; }
`;

// The order of the buttons, whatever the order of the thermostat.
const PRESET_ORDER = ['comfort', 'eco', 'boost', 'home', 'activity', 'sleep', 'away', 'frost'];
const HVAC_MODES = [
  ['heat', 'mdi:fire'], ['cool', 'mdi:snowflake'], ['heat_cool', 'mdi:sun-snowflake-variant'], ['auto', 'mdi:autorenew'],
  ['fan_only', 'mdi:fan'], ['dry', 'mdi:water-percent'], ['off', 'mdi:power'],
];
const DAY_MS = 24 * HOUR_MS;

const CLIMATE_EXPANDED_STYLES = `
  .room { grid-template-columns: 264px minmax(0, 1fr); }
  .room-now {
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 12px;
  }
  .room-temp {
    font-size: 96px;
    line-height: 107px;
    font-weight: 600;
    white-space: nowrap;
  }
  .room-temp span { font-size: 0.41em; color: var(--secondary-text-color); }
  .room-mode {
    display: flex;
    align-items: center;
    gap: 7px;
    font-size: 17px;
    line-height: 28px;
    font-weight: 600;
    color: var(--accent);
    --mdc-icon-size: 21px;
  }
  .room-target {
    display: flex;
    flex-direction: column;
    gap: 4px;
    text-align: center;
    font-size: 14px;
    line-height: 17px;
    color: var(--secondary-text-color);
  }
  .room-steps {
    padding: 0 9px;
    display: flex;
    align-items: center;
    justify-content: space-between;
  }
  ha-card.open .room-steps .step {
    width: 66px;
    height: 80px;
    font-size: 43px;
    color: var(--primary-text-color);
  }
  .room-steps .column-value { font-size: 44px; line-height: 57px; }
  .room-options {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 10px;
  }
  .room-line { display: flex; gap: 18px; }
  .room-line .options { flex: 1 1 auto; }
  .room-line .options + .options { flex: 0 0 auto; }
  .room-line .options + .options .seg { min-width: 46px; }
  .day {
    min-height: 92px;
    display: flex;
    flex-direction: column;
    gap: 3px;
    font-size: 13px;
    line-height: 16px;
    color: var(--secondary-text-color);
  }
  .day-line { display: flex; justify-content: space-between; }
  .day svg { display: block; width: 100%; height: 56px; overflow: visible; }
  .day .day-fill { fill: var(--accent); opacity: 0.16; }
  .day .day-curve {
    fill: none;
    stroke: var(--accent);
    stroke-width: 3px;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .day-hours { font-size: 12px; line-height: 14px; }
  ha-card.hud .room-temp {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 126px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .room-mode {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 20px;
    font-style: italic;
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  ha-card.hud .room-steps .column-value { font-size: 48px; font-style: italic; font-weight: 800; }
  .expanded.narrow .room-now { gap: 20px; }
  .expanded.narrow .room-steps { justify-content: space-evenly; }
  .expanded.narrow .room-line { flex-wrap: wrap; }
  .expanded.medium .room { grid-template-columns: 236px minmax(0, 1fr); }
  .expanded.medium .room-line { gap: 8px; }
  .expanded.medium .room-steps { padding: 0 4px; }
`;

class BastideClimateCard extends BastideCard {
  static get styles() {
    return CLIMATE_STYLES;
  }

  static get expandedStyles() {
    return CLIMATE_EXPANDED_STYLES;
  }

  static getConfigForm() {
    const sourceFilter = [{ domain: 'climate' }, { domain: 'switch' }, { domain: 'input_boolean' }];
    const thresholdFilter = [{ domain: 'input_number' }, { domain: 'number' }, { domain: 'sensor' }];
    const unit = lastHass?.config?.unit_system?.temperature || '°C';
    return {
      schema: [
        { name: 'title', selector: { text: {} } },
        { name: 'heat_pumps', selector: { entity: { multiple: true, filter: sourceFilter } } },
        { name: 'boilers', selector: { entity: { multiple: true, filter: sourceFilter } } },
        { name: 'outdoor_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'temperature' } } } },
        { name: 'boiler_threshold_entity', selector: { entity: { filter: thresholdFilter } } },
        { name: 'heat_pump_threshold_entity', selector: { entity: { filter: thresholdFilter } } },
        {
          name: 'switch_over',
          selector: { number: { min: -30, max: 30, step: 0.5, mode: 'box', unit_of_measurement: unit } },
        },
        { name: 'season_entity', selector: { entity: { filter: [{ domain: 'input_select' }, { domain: 'select' }, { domain: 'sensor' }] } } },
        { name: 'presence_entity', selector: { entity: {} } },
        layoutField('climate', ['rows', 'tiles', 'columns']),
        { name: 'compact', selector: { boolean: {} } },
        { name: 'expand', selector: { boolean: {} } },
        { name: 'summary', default: true, selector: { boolean: {} } },
        { name: 'central_mode_entity', selector: { entity: { filter: [{ domain: 'select' }, { domain: 'input_select' }] } } },
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'gauge_min', selector: { number: { min: -50, max: 30, step: 1, mode: 'box', unit_of_measurement: unit } } },
            { name: 'gauge_max', selector: { number: { min: -20, max: 60, step: 1, mode: 'box', unit_of_measurement: unit } } },
          ],
        },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.climate.${schema.name}`) : undefined),
      computeHelper: (schema) => (schema.name ? lookup(null, `editor.climate.${schema.name}_help`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const climates = ids.filter((id) => id.startsWith('climate.'));
    const outdoor = ids.find((id) => {
      const attrs = hass.states[id].attributes || {};
      return id.startsWith('sensor.')
        && attrs.device_class === 'temperature'
        && /outdoor|outside|exterior|ext[eé]rieur/i.test(`${id} ${attrs.friendly_name || ''}`);
    });
    const stub = { heat_pumps: climates.slice(0, 2), switch_over: CLIMATE_DEFAULTS.switch_over };
    if (outdoor) stub.outdoor_entity = outdoor;
    return stub;
  }

  watchedEntities() {
    const config = this._config;
    return [
      ...entityList(config.heat_pumps),
      ...entityList(config.boilers),
      config.outdoor_entity,
      config.boiler_threshold_entity,
      config.heat_pump_threshold_entity,
      config.season_entity,
      config.presence_entity,
      config.central_mode_entity,
    ].filter(Boolean);
  }

  edgeAccent() {
    return this._accent || 'neutral';
  }

  // Columns on their own need no frame around them.
  cardClasses() {
    if (this._config.layout !== 'columns') return [];
    return ['fit', this._config.summary === false ? 'plain' : '', this._config.compact ? 'compact' : ''];
  }

  // Heat pumps or boilers, with an optional display name each.
  _sources(value, kind) {
    return entityItems(value).map((item) => {
      const source = readSource(this._hass, item.entity, kind);
      if (item.name) source.name = item.name;
      return source;
    });
  }

  // The thermostats that open in large; a boiler behind a switch has nothing more to show.
  _rooms() {
    return [...this._sources(this._config.heat_pumps, 'hp'), ...this._sources(this._config.boilers, 'boiler')]
      .filter((source) => source.entityId.startsWith('climate.') && source.mode !== 'missing');
  }

  expansion(entityId, el) {
    if (!this._config.expand) return null;
    const room = entityId || el.closest('[data-room]')?.dataset.room;
    return this._rooms().some((source) => source.entityId === room) ? { view: { room } } : null;
  }

  _corner(source) {
    return this._config.expand && source.entityId.startsWith('climate.') && source.mode !== 'missing'
      ? cornerHtml(this, 'current') : '';
  }

  onLocal(action) {
    if (!action.startsWith('room:') || expanded.card !== this) return;
    expanded.view.room = action.slice(5);
    expanded.update();
  }

  expandedContent(view) {
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const rooms = this._rooms();
    const s = rooms.find((source) => source.entityId === view.room);
    if (!s) return null;
    const stateObj = hass.states[s.entityId];
    const a = stateObj.attributes || {};
    const off = ['off', 'unavailable'].includes(s.mode);
    const accent = off ? 'steel' : s.kind;
    const head = rooms.length > 1
      ? `<div class="segmented" role="group" aria-label="${escapeHtml(t('rooms'))}">${rooms.map((room) => `
          <button type="button" class="seg accent-${accent}${room === s ? ' active' : ''}" aria-pressed="${room === s}"
            data-local="room:${escapeHtml(room.entityId)}"><span>${escapeHtml(room.name)}</span></button>`).join('')}</div>`
      : ui.header({ icon: 'mdi:thermostat', title: s.name, accent });

    const moving = s.mode === 'heating' || s.mode === 'cooling';
    const steps = s.target === null ? '' : `
      <div class="room-target">
        <span>${escapeHtml(t('target'))}</span>
        <div class="room-steps">${ui.steps({
    entityId: s.entityId, target: s.target, step: s.step, labels: { down: t('lower'), up: t('raise') }, value: `${formatNumber(hass, s.target)}°`,
  })}</div>
      </div>`;

    // What the thermostat calls its own settings, in the language of Home
    // Assistant, unless the card has a shorter word for it.
    const word = (group, attribute, value) => {
      const own = lookup(hass, `climate.${group}.${value}`);
      if (own) return own;
      let text = '';
      try {
        text = hass.formatEntityAttributeValue?.(stateObj, attribute, value) || '';
      } catch (err) {
        text = '';
      }
      text = text || String(value);
      return text.charAt(0).toUpperCase() + text.slice(1);
    };
    const set = (service, field, value) => ui.action(`climate.${service}`, { entity_id: s.entityId, [field]: value });
    const list = (value) => (Array.isArray(value) ? value : []);
    const row = (label, items) => (items.length ? ui.options({ label, items }) : '');

    const rank = (preset) => (PRESET_ORDER.includes(preset) ? PRESET_ORDER.indexOf(preset) : PRESET_ORDER.length);
    // Some thermostats give the temperature of each setting, with others for when nobody is home.
    const away = a.presence_manager?.presence_state === 'off' ? '_away' : '';
    const presets = list(a.preset_modes).filter((preset) => preset !== 'none').sort((x, y) => rank(x) - rank(y)).map((preset) => {
      const temperatures = a.preset_temperatures || {};
      const degrees = (s.cools ? [`_cool${away}`, '_cool'] : []).concat(away, '')
        .map((kind) => toNumber(temperatures[`${preset}${kind}_temp`])).find((value) => value !== null);
      return {
        text: word('presets', 'preset_mode', preset) + (degrees ? ` ${formatNumber(hass, degrees)}°` : ''),
        active: a.preset_mode === preset,
        action: set('set_preset_mode', 'preset_mode', preset),
      };
    });
    const known = HVAC_MODES.filter(([mode]) => list(a.hvac_modes).includes(mode));
    const modes = known.map(([mode, icon]) => ({
      text: word('modes', 'state', mode), icon, active: stateObj.state === mode, action: set('set_hvac_mode', 'hvac_mode', mode),
    }));
    const fans = list(a.fan_modes).map((mode) => {
      const text = word('fans', 'fan_mode', mode);
      return {
        text, label: `${t('fan_mode')} ${text}`, active: a.fan_mode === mode, action: set('set_fan_mode', 'fan_mode', mode),
      };
    });
    // Swinging or not: the thermostat may know several ways to, one is enough here.
    const swings = [
      ['swing_mode', 'swing_vertical', 'mdi:arrow-up-down-bold', 'set_swing_mode'],
      ['swing_horizontal_mode', 'swing_horizontal', 'mdi:arrow-left-right-bold', 'set_swing_horizontal_mode'],
    ].flatMap(([field, name, icon, service]) => {
      const ways = list(a[`${field}s`]);
      const way = ways.find((item) => item === 'on') || ways.find((item) => item !== 'off');
      if (!ways.includes('off') || !way) return [];
      const active = Boolean(a[field]) && a[field] !== 'off';
      return [{ label: t(name), icon, active, action: set(service, field, active ? 'off' : way) }];
    });
    this._syncDay(s.entityId);
    const body = `
      <div class="open-body room accent-${accent}">
        <div class="room-now">
          <div>
            <div class="room-temp">${s.current === null ? '–' : escapeHtml(formatNumber(hass, s.current, 1))}<span>°</span></div>
            <span class="room-mode"><ha-icon class="${moving ? 'fx-spin' : ''}" icon="${s.mode === 'cooling' ? 'mdi:snowflake' : s.kind === 'boiler' ? 'mdi:fire' : 'mdi:fan'}"></ha-icon>${escapeHtml(t(s.mode))}</span>
          </div>
          ${steps}
        </div>
        <div class="room-options">
          ${row(t('preset'), presets)}
          ${row(t('hvac_mode'), modes)}
          ${fans.length || swings.length ? `<div class="room-line">${row(t('fan_mode'), fans)}${row(t('swing'), swings)}</div>` : ''}
          ${this._dayHtml(s)}
        </div>
      </div>`;
    return { title: s.name, head, body, accent };
  }

  // The last 24 hours of a room, read again after five minutes.
  async _syncDay(entityId) {
    this._days = this._days || {};
    if (Date.now() - (this._days[entityId]?.at || 0) < 5 * 60000) return;
    this._days[entityId] = { ...this._days[entityId], at: Date.now() };
    try {
      const end = new Date();
      const history = await fetchHistory(this._hass, [entityId], new Date(end - DAY_MS), end, true);
      const points = [];
      for (const point of history[entityId]) {
        const value = toNumber(point.a?.current_temperature);
        if (value !== null && points[points.length - 1]?.value !== value) points.push({ t: point.t, value });
      }
      const values = points.map((point) => point.value);
      Object.assign(this._days[entityId], {
        points: evenSteps(points, end - DAY_MS, end.getTime()), low: Math.min(...values), high: Math.max(...values),
      });
    } catch (err) {
      // No history for this thermostat: the panel does without the curve.
    }
    if (expanded.card === this) expanded.update();
  }

  // Drawn in a 1000 x 60 box stretched to the width of the panel.
  _dayHtml(source) {
    const { points, low, high } = this._days?.[source.entityId] || {};
    if (!points) return '<div class="day"></div>';
    if (!points.length) return '';
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    // Moves on with each reading of the history only.
    const end = this._days[source.entityId].at;
    const start = end - DAY_MS;
    const span = Math.max(high - low, 0.5);
    const x = (time) => (((Math.max(time, start) - start) / DAY_MS) * 1000).toFixed(1);
    const y = (value) => (4 + ((high - value) / span) * 48).toFixed(1);
    const line = [...points, { t: end, value: points[points.length - 1].value }].map((point) => `${x(point.t)} ${y(point.value)}`).join(' L');
    const from = x(points[0].t);
    const hour = (time) => formatHome(hass, new Date(time), { hour: 'numeric' });
    const hours = [0, 6, 12, 18, 24].map((shift) => hour(start + shift * HOUR_MS));
    hours[0] = t('yesterday', { time: hours[0] });
    const degrees = (value) => `${formatNumber(hass, value, 1)}°`;
    const range = t('span', { low: degrees(low), high: degrees(high) });
    return `
      <div class="day" role="img" aria-label="${escapeHtml(`${t('last_day')}, ${range}`)}">
        <span class="day-line"><span>${escapeHtml(t('last_day'))}</span><span>${escapeHtml(range)}</span></span>
        <svg viewBox="0 0 1000 60" preserveAspectRatio="none">
          <path class="day-fill" d="M${from} 60 L${line} L1000 60 Z"></path><path class="day-curve" d="M${line}"></path></svg>
        <span class="day-line day-hours">${hours.map((text) => `<span>${escapeHtml(text)}</span>`).join('')}</span>
      </div>`;
  }

  // The selector of the thermostats' common mode, as a row of buttons.
  _centralModeHtml() {
    const hass = this._hass;
    const entityId = this._config.central_mode_entity;
    const stateObj = entityId ? hass.states[entityId] : undefined;
    if (!isUsable(stateObj)) return '';
    const wanted = Array.isArray(this._config.central_modes) ? this._config.central_modes : null;
    const options = (stateObj.attributes?.options || []).filter((option) => !wanted || wanted.includes(option));
    const domain = entityId.split('.')[0];
    const buttons = options.map((option) => {
      const active = option === stateObj.state;
      let label = option;
      try {
        if (typeof hass.formatEntityState === 'function') label = hass.formatEntityState(stateObj, option);
      } catch (err) {
        label = option;
      }
      return `<button type="button" class="seg${active ? ' active' : ''}" aria-pressed="${active ? 'true' : 'false'}"
        ${ui.action(`${domain}.select_option`, { entity_id: entityId, option })}><span>${escapeHtml(label)}</span></button>`;
    }).join('');
    return `<div class="segmented accent-hp" role="group" aria-label="${escapeHtml(this.t('climate.central_mode'))}">${buttons}</div>`;
  }

  _tileHtml(s, unit) {
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const active = !['off', 'unavailable', 'missing'].includes(s.mode);
    const moving = s.mode === 'heating' || s.mode === 'cooling';
    const icon = s.mode === 'cooling' ? 'mdi:snowflake' : 'mdi:fan';
    const target = s.target === null ? '' : formatTemperature(hass, s.target, unit);
    const steps = s.target !== null && s.entityId.startsWith('climate.')
      ? ui.steps({ entityId: s.entityId, target: s.target, step: s.step, labels: { down: t('lower'), up: t('raise') } })
      : '';
    return `
      <div class="tile accent-${s.kind}${active ? ' active' : ''}${this._corner(s) ? ' expands' : ''}" data-room="${escapeHtml(s.entityId)}">
        <div class="tile-top">
          <button type="button" class="tile-name" data-entity="${escapeHtml(s.entityId)}">${escapeHtml(s.name)}</button>
          <span class="tile-mode"><ha-icon class="${moving ? 'fx-spin' : ''}" icon="${icon}"></ha-icon>${escapeHtml(t(s.mode))}</span>
        </div>
        <button type="button" class="tile-temp" data-entity="${escapeHtml(s.entityId)}">${s.current === null ? '—' : escapeHtml(formatNumber(hass, s.current, 1))}<span class="tile-unit">°</span></button>
        <div class="tile-bottom">
          <span class="tile-target">${target ? `${escapeHtml(t('target'))} <strong>${escapeHtml(target)}</strong>` : ''}</span>
          ${steps}
        </div>
        ${this._corner(s)}
      </div>`;
  }

  _columnHtml(s) {
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const active = !['off', 'unavailable', 'missing'].includes(s.mode);
    const moving = s.mode === 'heating' || s.mode === 'cooling';
    const compact = Boolean(this._config.compact);
    const icon = s.mode === 'cooling' ? 'mdi:snowflake' : 'mdi:fan';
    const steps = s.target !== null && s.entityId.startsWith('climate.')
      ? ui.steps({
        entityId: s.entityId,
        target: s.target,
        step: s.step,
        labels: { down: `${s.name}: ${t('lower')}`, up: `${s.name}: ${t('raise')}` },
        value: `${formatNumber(hass, s.target)}°`,
        caption: compact ? t('target') : '',
      })
      : '';
    return `
      <div class="panel accent-${s.kind}${active ? ' active' : ''}${this._corner(s) ? ' expands' : ''}" data-room="${escapeHtml(s.entityId)}">
        <div class="column-top">
          <button type="button" class="tile-name" data-entity="${escapeHtml(s.entityId)}">${escapeHtml(s.name)}</button>
          <span class="tile-mode"><ha-icon class="${moving ? 'fx-spin' : ''}" icon="${icon}"></ha-icon>${escapeHtml(t(s.mode))}</span>
        </div>
        <button type="button" class="column-temp" data-entity="${escapeHtml(s.entityId)}">${s.current === null ? '—' : escapeHtml(formatNumber(hass, s.current, 1))}<span class="tile-unit">°</span></button>
        <div class="column-target">${steps ? `${compact ? '' : `<span>${escapeHtml(t('target'))}</span>`}<div class="column-steps">${steps}</div>` : ''}</div>
        ${this._corner(s)}
      </div>`;
  }

  _stripHtml(s, unit) {
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const active = !['off', 'unavailable', 'missing'].includes(s.mode);
    const room = s.current === null ? '' : ` · ${t('room', { value: formatTemperature(hass, s.current, unit, 1) })}`;
    const steps = s.target !== null && s.entityId.startsWith('climate.')
      ? ui.steps({ entityId: s.entityId, target: s.target, step: s.step, labels: { down: t('lower'), up: t('raise') } })
      : '';
    return `
      <div class="strip accent-${s.kind}${active ? ' active' : ''}">
        <span class="icon"><ha-icon class="${s.mode === 'heating' ? 'fx-flicker' : ''}" icon="mdi:fire"></ha-icon></span>
        <button type="button" class="strip-text" data-entity="${escapeHtml(s.entityId)}">
          <span class="name">${escapeHtml(s.name)}</span>
          <span class="state">${escapeHtml(sourceStatus(hass, s, unit) + room)}</span>
        </button>
        ${steps}
      </div>`;
  }

  // The switch-over band: the boiler takes over below `low`, the heat pumps
  // above `high`. Each edge keeps the helper it came from, if any, so it can
  // be edited from the card. With a single threshold, both edges are the same.
  _thresholds() {
    const hass = this._hass;
    const config = this._config;
    const fixed = toNumber(config.switch_over) ?? CLIMATE_DEFAULTS.switch_over;
    const boilerValue = entityNumber(hass, config.boiler_threshold_entity);
    const pumpValue = entityNumber(hass, config.heat_pump_threshold_entity);
    let low = boilerValue === null
      ? { value: fixed, entityId: null }
      : { value: boilerValue, entityId: config.boiler_threshold_entity };
    let high = pumpValue === null
      ? low
      : { value: pumpValue, entityId: config.heat_pump_threshold_entity };
    if (high.value < low.value) [low, high] = [high, low];
    return { low, high };
  }

  renderContent() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const unit = hass.config?.unit_system?.temperature || '°C';
    const title = config.title || t('title');

    const heatPumps = this._sources(config.heat_pumps, 'hp');
    const boilers = this._sources(config.boilers, 'boiler');
    const sources = [...heatPumps, ...boilers];

    if (!sources.length) {
      this._accent = 'neutral';
      return ui.header({ icon: 'mdi:thermometer', title }) + ui.setup(t('setup'));
    }

    // What is running: heating wins over cooling, and the boiler is named
    // first when both heat sources run at once.
    const pumpHeats = heatPumps.some((s) => s.heats);
    const boilerHeats = boilers.some((s) => s.heats);
    let status = 'all_off';
    let accent = 'neutral';
    if (pumpHeats && boilerHeats) [status, accent] = ['both_on', 'boiler'];
    else if (boilerHeats) [status, accent] = ['boiler_on', 'boiler'];
    else if (pumpHeats) [status, accent] = ['hp_on', 'hp'];
    else if (sources.some((s) => s.cools)) [status, accent] = ['cool_on', 'hp'];
    const cooling = status === 'cool_on';

    // Outdoor temperature against the switch-over band.
    const outdoorState = config.outdoor_entity ? hass.states[config.outdoor_entity] : undefined;
    const outdoor = entityNumber(hass, config.outdoor_entity);
    const outdoorUnit = outdoorState?.attributes?.unit_of_measurement || unit;
    const edges = this._thresholds();
    const low = edges.low.value;
    const high = edges.high.value;
    const outdoorText = outdoor === null ? '' : formatTemperature(hass, outdoor, outdoorUnit, 1);
    const lowText = formatTemperature(hass, low, outdoorUnit);
    const highText = formatTemperature(hass, high, outdoorUnit);
    const bandText = low === high ? lowText : `${formatNumber(hass, low)}–${highText}`;

    let reason = '';
    if (status === 'all_off') reason = t('off_reason');
    else if (outdoor !== null && cooling) reason = t('cool_reason', { outdoor: outdoorText });
    else if (outdoor !== null && outdoor < low) reason = t('below', { outdoor: outdoorText, threshold: lowText });
    else if (outdoor !== null && outdoor > high) reason = t('above', { outdoor: outdoorText, threshold: highText });
    else if (outdoor !== null && low === high) reason = t('above', { outdoor: outdoorText, threshold: highText });
    else if (outdoor !== null) {
      reason = t('between', { outdoor: outdoorText, low: formatNumber(hass, low), high: highText });
    }

    const seasonState = config.season_entity ? hass.states[config.season_entity] : undefined;
    const presenceState = config.presence_entity ? hass.states[config.presence_entity] : undefined;

    this._accent = accent;
    let body;
    if (config.layout === 'columns') {
      body = (heatPumps.length ? `<div class="panels columns">${heatPumps.map((s) => this._columnHtml(s)).join('')}</div>` : '')
        + boilers.map((s) => this._stripHtml(s, unit)).join('');
    } else if (config.layout === 'tiles') {
      body = (heatPumps.length ? `<div class="tiles">${heatPumps.map((s) => this._tileHtml(s, unit)).join('')}</div>` : '')
        + boilers.map((s) => this._stripHtml(s, unit)).join('');
    } else {
      body = ui.list(sources.map((s) => ui.row({
        entityId: s.entityId,
        icon: s.kind === 'boiler' ? 'mdi:fire' : 'mdi:fan',
        name: s.name,
        state: sourceStatus(hass, s, unit),
        value: s.current === null ? '' : formatTemperature(hass, s.current, unit, 1),
        accent: s.kind,
        active: !['off', 'unavailable', 'missing'].includes(s.mode),
      })));
    }

    // Only the devices: no title, status line, gauge or footer.
    if (config.summary === false) return body;

    // In the HUD look the headline gets a moving icon: a turning fan for the
    // heat pumps or the air conditioning, a flickering flame for the boiler.
    const statusIcon = this._hud ? {
      hp_on: ['mdi:fan', 'fx-spin'],
      boiler_on: ['mdi:fire', 'fx-flicker'],
      both_on: ['mdi:fire', 'fx-flicker'],
      cool_on: ['mdi:snowflake', 'fx-spin'],
    }[status] : null;

    return [
      ui.header({
        icon: cooling ? 'mdi:snowflake' : 'mdi:thermometer',
        title,
        accent,
        extra: this._centralModeHtml(),
        chip: isUsable(seasonState) ? { entityId: config.season_entity, text: formatState(hass, seasonState) } : null,
      }),
      ui.status({ headline: t(status), reason, accent, icon: statusIcon?.[0], iconFx: statusIcon?.[1] }),
      outdoor !== null && !cooling ? this._gaugeHtml({ outdoor, edges, unit: outdoorUnit, outdoorText, bandText }) : '',
      body,
      isUsable(presenceState)
        ? ui.footer({
          entityId: config.presence_entity,
          text: `${presenceState.attributes?.friendly_name || config.presence_entity} · ${formatState(hass, presenceState)}`,
        })
        : '',
    ].join('');
  }

  _gaugeHtml({ outdoor, edges, unit, outdoorText, bandText }) {
    const hass = this._hass;
    const t = (key, vars) => this.t(`climate.${key}`, vars);
    const low = edges.low.value;
    const high = edges.high.value;
    const single = edges.low === edges.high;
    let min = toNumber(this._config.gauge_min) ?? CLIMATE_DEFAULTS.gauge_min;
    let max = toNumber(this._config.gauge_max) ?? CLIMATE_DEFAULTS.gauge_max;
    if (max <= min) [min, max] = [CLIMATE_DEFAULTS.gauge_min, CLIMATE_DEFAULTS.gauge_max];

    const percent = (value) => ((Math.min(max, Math.max(min, value)) - min) / (max - min)) * 100;
    const marker = percent(outdoor);
    const lowPct = percent(low);
    const highPct = percent(high);
    // Keep the floating labels inside the card.
    const valueLeft = Math.min(88, Math.max(12, marker));
    const bandCentre = (lowPct + highPct) / 2;
    const ticks = single
      ? `<span class="threshold" style="left: ${lowPct.toFixed(2)}%"></span>`
      : `<span class="threshold" style="left: ${lowPct.toFixed(2)}%"></span>
         <span class="threshold" style="left: ${highPct.toFixed(2)}%"></span>`;

    // One chip per threshold. A threshold read from a helper opens it when
    // tapped, so it can be changed from the card.
    const chip = (edge, key) => {
      const value = formatTemperature(hass, edge.value, unit);
      return ui.chip({ entityId: edge.entityId, text: value, label: t(key, { value }) });
    };
    const chips = single
      ? chip(edges.low, 'threshold_single')
      : chip(edges.low, 'threshold_boiler') + chip(edges.high, 'threshold_hp');

    // HUD look: one slanted cell per degree, the current one blinking.
    let bar;
    if (this._hud) {
      const cells = [];
      for (let v = Math.floor(min); v < max; v += 1) {
        const middle = v + 0.5;
        const zone = middle < low ? 'boiler' : (middle < high ? 'band' : 'hp');
        const current = outdoor >= v && outdoor < v + 1;
        cells.push(`<span class="cell cell-${zone}${current ? ' current fx-blink' : ''}"></span>`);
      }
      bar = `<div class="gauge-cells" aria-hidden="true">${cells.join('')}</div>`;
    } else {
      bar = `
          <div class="gauge-bar" aria-hidden="true">
            <span class="zone-boiler" style="width: ${lowPct.toFixed(2)}%"></span>
            <span class="zone-band" style="width: ${(highPct - lowPct).toFixed(2)}%"></span>
            <span class="zone-hp"></span>
            ${ticks}
            <span class="marker" style="left: ${marker.toFixed(2)}%"></span>
          </div>`;
    }

    return `
      <div class="gauge">
        <div class="gauge-scale" role="img" aria-label="${escapeHtml(t('gauge_label', { outdoor: outdoorText, threshold: bandText }))}">
          <div class="gauge-value" aria-hidden="true"><span style="left: ${valueLeft.toFixed(2)}%">${this._hud ? '▼ ' : ''}${escapeHtml(outdoorText)}</span></div>
          ${bar}
        </div>
        <div class="gauge-labels">
          <span class="zone-label">${escapeHtml(t('zone_boiler'))}</span>
          <span class="spacer" style="flex-grow: ${bandCentre.toFixed(2)}"></span>
          <div class="thresholds">${chips}</div>
          <span class="spacer" style="flex-grow: ${(100 - bandCentre).toFixed(2)}"></span>
          <span class="zone-label">${escapeHtml(t('zone_hp'))}</span>
        </div>
      </div>`;
  }
}

/* ------------------------------------------------------------------------ */
/* 4b. Presence card                                                        */
/* ------------------------------------------------------------------------ */

// Default icon for a presence mode, guessed from its name (English or French).
const PRESENCE_ICONS = [
  [/^(pr[ée]sent|home|maison|at home)/i, 'mdi:home'],
  [/^(soir|evening)/i, 'mdi:weather-sunset'],
  [/^(nuit|night|sleep)/i, 'mdi:weather-night'],
  [/^(absen|away)/i, 'mdi:exit-run'],
  [/^(vacan|holiday|vacation)/i, 'mdi:airplane'],
  [/^(invit|guest)/i, 'mdi:account-multiple'],
];
// Presence modes take the accents in this order; blue, kept for heat pumps, comes last.
const MODE_ACCENTS = ['orange', 'pink', 'violet', 'steel', 'teal', 'yellow', 'green', 'blue'];

const PRESENCE_STYLES = `
  .presence {
    display: flex;
    flex-wrap: wrap;
    align-items: flex-end;
    justify-content: space-between;
    gap: 12px;
  }
  .presence-now {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  .label {
    font-size: 12px;
    letter-spacing: 0.12em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .presence-mode {
    font-size: 32px;
    line-height: 38px;
    font-weight: 600;
  }
  .presence-side {
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .outdoor {
    display: flex;
    flex-direction: column;
    align-items: flex-end;
  }
  .outdoor-value {
    font-size: 28px;
    line-height: 32px;
    font-weight: 600;
  }
  .modes {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(92px, 1fr));
    gap: 8px;
  }
  .mode {
    min-height: 60px;
    padding: 6px;
    box-sizing: border-box;
    border: 2px solid var(--divider-color);
    border-radius: 12px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-text-color);
    --mdc-icon-size: 22px;
  }
  .mode-inner {
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 4px;
  }
  .mode ha-icon { color: var(--accent); }
  .mode-name {
    font-size: 13px;
    font-weight: 600;
    text-align: center;
  }
  .mode.active {
    border-color: var(--accent);
    background: var(--accent);
    color: var(--bc-on-accent);
  }
  .mode.active ha-icon { color: var(--bc-on-accent); }
  ha-card.hud .presence-mode,
  ha-card.hud .outdoor-value {
    font-family: var(--ha-font-family-heading, inherit);
    font-style: italic;
    font-weight: 800;
    text-transform: uppercase;
  }
  ha-card.hud .presence-mode { font-size: 44px; line-height: 46px; }
  ha-card.hud .outdoor-value { font-size: 36px; line-height: 38px; }
  ha-card.hud .mode {
    border-radius: 0;
    transform: skewX(-12deg);
    transition: transform 0.15s ease, filter 0.15s ease, box-shadow 0.2s ease;
  }
  ha-card.hud .mode:hover {
    transform: skewX(-12deg) translateY(-3px);
    filter: brightness(1.2);
    box-shadow: 0 10px 22px -8px var(--accent);
  }
  ha-card.hud .mode:active {
    transform: skewX(-12deg) translateY(1px) scale(0.97);
    filter: brightness(1.35);
  }
  ha-card.hud .mode.active { --glow: color-mix(in srgb, var(--accent) 55%, transparent); }
  ha-card.hud .mode-inner { transform: skewX(12deg); }
  .presence-mode { display: inline-block; }
  ha-card.hud .mode-name {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 15px;
    font-style: italic;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }

  /* Bar layout: only the buttons, icon and name side by side. */
  ha-card.bar .content { padding: 0 6px; }
  ha-card.bar .modes {
    flex: 1;
    grid-template-columns: repeat(auto-fit, minmax(110px, 1fr));
  }
  ha-card.bar .mode {
    min-height: 62px;
    padding: 0 4px;
    background: var(--ha-card-background, var(--card-background-color));
    --mdc-icon-size: 24px;
  }
  ha-card.bar .mode.active { background: var(--accent); }
  ha-card.bar .mode-inner { flex-direction: row; gap: 8px; }
  ha-card.bar .mode-name { font-size: 15px; }
  ha-card.hud.bar .mode-name { font-size: 18px; letter-spacing: 0.05em; }
`;

class BastidePresenceCard extends BastideCard {
  static get styles() {
    return PRESENCE_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { filter: [{ domain: 'input_select' }, { domain: 'select' }] } } },
        { name: 'title', selector: { text: {} } },
        { name: 'outdoor_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'temperature' } } } },
        { name: 'season_entity', selector: { entity: { filter: [{ domain: 'input_select' }, { domain: 'select' }, { domain: 'sensor' }] } } },
        layoutField('presence', ['full', 'bar']),
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.presence.${schema.name}`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const entity = ids.find((id) => id.startsWith('input_select.') && /presen|mode/i.test(id))
      || ids.find((id) => id.startsWith('input_select.'));
    return entity ? { entity } : {};
  }

  getCardSize() {
    return 3;
  }

  edgeAccent() {
    return this._accent || 'orange';
  }

  cardClasses() {
    return this._config.layout === 'bar' ? ['plain', 'fit', 'bar'] : [];
  }

  watchedEntities() {
    const config = this._config;
    return [config.entity, config.outdoor_entity, config.season_entity].filter(Boolean);
  }

  _modeStyle(option, index) {
    const custom = (this._config.modes || {})[option] || {};
    const guessed = PRESENCE_ICONS.find(([pattern]) => pattern.test(option));
    return {
      icon: custom.icon || (guessed ? guessed[1] : 'mdi:checkbox-blank-circle-outline'),
      accent: accentName(custom.color, MODE_ACCENTS[index % MODE_ACCENTS.length]),
    };
  }

  renderContent() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`presence.${key}`, vars);
    const title = config.title || t('title');
    const stateObj = config.entity ? hass.states[config.entity] : undefined;
    if (!stateObj) {
      return ui.header({ icon: 'mdi:home', title }) + ui.setup(t('setup'));
    }

    const options = stateObj.attributes?.options || [];
    const current = stateObj.state;
    const domain = config.entity.split('.')[0];
    const currentIndex = options.indexOf(current);
    const currentAccent = currentIndex >= 0 ? this._modeStyle(current, currentIndex).accent : 'neutral';

    const outdoorState = config.outdoor_entity ? hass.states[config.outdoor_entity] : undefined;
    const outdoor = entityNumber(hass, config.outdoor_entity);
    const unit = outdoorState?.attributes?.unit_of_measurement || hass.config?.unit_system?.temperature || '°C';
    const seasonState = config.season_entity ? hass.states[config.season_entity] : undefined;

    const outdoorHtml = outdoor === null
      ? ''
      : `<button type="button" class="outdoor" data-entity="${escapeHtml(config.outdoor_entity)}">
           <span class="outdoor-value">${escapeHtml(formatTemperature(hass, outdoor, unit, 1))}</span>
           <span class="label">${escapeHtml(t('outdoor'))}</span>
         </button>`;
    const seasonHtml = isUsable(seasonState)
      ? ui.chip({ entityId: config.season_entity, text: formatState(hass, seasonState) })
      : '';

    // When the mode changes, the big name glitches once. The card is redrawn
    // from scratch, so the class is only set on the redraw that follows a change.
    this._accent = currentAccent;
    const glitch = this._lastMode !== undefined && this._lastMode !== current ? 'fx-glitch-a' : '';
    this._lastMode = current;

    const modes = options.map((option, index) => {
      const style = this._modeStyle(option, index);
      const active = option === current;
      return `
        <button type="button" class="mode accent-${style.accent}${active ? ' active fx-pulse' : ''}" aria-pressed="${active ? 'true' : 'false'}"
          ${ui.action(`${domain}.select_option`, { entity_id: config.entity, option })}>
          <span class="mode-inner">
            <ha-icon icon="${escapeHtml(style.icon)}"></ha-icon>
            <span class="mode-name">${escapeHtml(option)}</span>
          </span>
        </button>`;
    }).join('');
    const modesHtml = `<div class="modes" role="group" aria-label="${escapeHtml(t('modes'))}">${modes}</div>`;
    if (config.layout === 'bar') return modesHtml;

    return `
      <div class="presence">
        <div class="presence-now accent-${currentAccent}">
          <span class="label">${escapeHtml(title)}</span>
          <button type="button" class="presence-mode ${glitch}" data-entity="${escapeHtml(config.entity)}">${escapeHtml(isUsable(stateObj) ? current : t('unavailable'))}</button>
        </div>
        <div class="presence-side">${outdoorHtml}${seasonHtml}</div>
      </div>
      ${modesHtml}`;
  }
}

/* ------------------------------------------------------------------------ */
/* Media players, shared by the media and entities cards                    */
/* ------------------------------------------------------------------------ */

// media_player supported_features bits.
const MEDIA_FEATURES = {
  PAUSE: 1, SEEK: 2, VOLUME_SET: 4, VOLUME_MUTE: 8, PREVIOUS: 16, NEXT: 32, TURN_ON: 128, TURN_OFF: 256, PLAY: 16384, SHUFFLE: 32768, REPEAT: 262144,
};
const VOLUME_CELLS = 10;

const VOLUME_STYLES = `
  .volume {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .volume .step {
    width: 36px;
    height: 32px;
    --mdc-icon-size: 18px;
  }
  .cells {
    flex: 1;
    display: grid;
    grid-template-columns: repeat(${VOLUME_CELLS}, 1fr);
    gap: 3px;
  }
  .cell {
    height: 14px;
    border-radius: 2px;
    background: var(--bc-surface);
  }
  .cell.on { background: var(--accent); }
  .cells.muted .cell.on { background: color-mix(in srgb, var(--accent) 35%, transparent); }
  ha-card.hud .volume .cell {
    border-radius: 0;
    transform: skewX(-12deg);
  }
`;

// Minus, ten steps, plus, with a mute button in front unless `compact`.
function volumeHtml(card, entityId, stateObj, compact = false) {
  const a = stateObj.attributes || {};
  const features = toNumber(a.supported_features) || 0;
  const level = toNumber(a.volume_level);
  if (!(features & MEDIA_FEATURES.VOLUME_SET) || level === null) return '';
  const muted = Boolean(a.is_volume_muted);
  const set = (value) => ui.action('media_player.volume_set', {
    entity_id: entityId,
    volume_level: Number(Math.min(1, Math.max(0, value)).toFixed(2)),
  });
  const lit = Math.round(level * VOLUME_CELLS);
  const cells = Array.from({ length: VOLUME_CELLS }, (_, i) => `
    <button type="button" class="cell${i < lit ? ' on' : ''}" aria-label="${escapeHtml(card.t('media.volume_to', { value: (i + 1) * 10 }))}"
      ${set((i + 1) / VOLUME_CELLS)}></button>`).join('');
  if (compact) {
    return `
      <div class="volume">
        <button type="button" class="step" aria-label="${escapeHtml(card.t('media.volume_down'))}" ${set(level - 0.05)}><ha-icon icon="mdi:volume-minus"></ha-icon></button>
        <div class="cells${muted ? ' muted' : ''}">${cells}</div>
        <button type="button" class="step" aria-label="${escapeHtml(card.t('media.volume_up'))}" ${set(level + 0.05)}><ha-icon icon="mdi:volume-plus"></ha-icon></button>
      </div>`;
  }
  const mute = features & MEDIA_FEATURES.VOLUME_MUTE
    ? `<button type="button" class="step" aria-label="${escapeHtml(card.t(muted ? 'media.unmute' : 'media.mute'))}"
        ${ui.action('media_player.volume_mute', { entity_id: entityId, is_volume_muted: !muted })}>
        <ha-icon icon="${muted ? 'mdi:volume-off' : 'mdi:volume-high'}"></ha-icon></button>`
    : '<span class="icon"><ha-icon icon="mdi:volume-high"></ha-icon></span>';
  return `
    <div class="volume">
      ${mute}
      <button type="button" class="step" aria-label="${escapeHtml(card.t('media.volume_down'))}" ${set(level - 0.05)}><ha-icon icon="mdi:minus"></ha-icon></button>
      <div class="cells${muted ? ' muted' : ''}">${cells}</div>
      <button type="button" class="step" aria-label="${escapeHtml(card.t('media.volume_up'))}" ${set(level + 0.05)}><ha-icon icon="mdi:plus"></ha-icon></button>
    </div>`;
}

/* ------------------------------------------------------------------------ */
/* 4c. Entities card                                                        */
/* ------------------------------------------------------------------------ */

const TOGGLE_DOMAINS = ['light', 'switch', 'input_boolean', 'fan', 'automation'];
const DOMAIN_ICONS = {
  light: 'mdi:lightbulb', switch: 'mdi:power-plug', input_boolean: 'mdi:toggle-switch-outline',
  fan: 'mdi:fan', automation: 'mdi:robot', media_player: 'mdi:television', climate: 'mdi:thermostat',
  sensor: 'mdi:eye', binary_sensor: 'mdi:checkbox-blank-circle-outline', camera: 'mdi:cctv',
  update: 'mdi:package-up', cover: 'mdi:window-shutter', lock: 'mdi:lock', person: 'mdi:account',
};
const IDLE_STATES = ['off', 'idle', 'standby', 'unavailable', 'unknown', 'closed', 'locked', 'not_home'];

const ENTITIES_STYLES = `
  .tiles-root {
    flex: 1;
    min-height: 0;
    display: flex;
    container-type: inline-size;
  }
  .command {
    padding: 8px 14px;
    gap: 6px;
    cursor: pointer;
    text-align: left;
  }
  .command-top {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 24px;
  }
  .command.active .command-top { color: var(--accent); }
  .command-state {
    min-width: 0;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    font-size: 14px;
    font-weight: 600;
  }
  .command-text {
    min-width: 0;
    max-width: 100%;
    display: flex;
    flex-direction: column;
    gap: 1px;
  }
  .command .name { font-size: 16px; }
  .command:active { filter: brightness(1.35); }
  ha-card.hud .command-state {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 16px;
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  ha-card.hud .command .name { font-size: 16px; letter-spacing: 0.05em; }
  @container (max-width: 400px) {
    .tiles-root .panels { grid-template-columns: repeat(auto-fit, minmax(96px, 1fr)); gap: 9px; }
    .tiles-root .command { padding: 8px 9px; }
    .command-top { gap: 4px; --mdc-icon-size: 21px; }
    .command-state, ha-card.hud .command-state { font-size: 12px; letter-spacing: 0; }
    .command .name { white-space: normal; line-height: 18px; }
  }
`;

const ENTITIES_EXPANDED_STYLES = `${VOLUME_STYLES}
  .device { display: flex; flex-direction: column; justify-content: space-evenly; gap: 12px; }
  .device-power { display: flex; gap: 9px; padding: 0 6px; }
  ha-card.open .device-power .seg { flex: 1 1 auto; min-height: 48px; font-size: 17px; --mdc-icon-size: 21px; }
  ha-card.open .device .volume .step { height: 46px; }
  .device-state { font-size: 17px; font-weight: 600; white-space: nowrap; color: var(--accent); }
  ha-card.hud .device-state { font-family: var(--ha-font-family-heading, inherit); font-size: 18px; font-weight: 700; text-transform: uppercase; }
  .expanded.small .open-head .header { gap: 16px; }
`;

class BastideEntitiesCard extends BastideCard {
  static get styles() {
    return ENTITIES_STYLES;
  }

  static get expandedStyles() {
    return ENTITIES_EXPANDED_STYLES;
  }

  // Media players have more to set than their details show at a glance.
  _opens(item) {
    return Boolean(this._config.expand) && item.entity.startsWith('media_player.') && isUsable(this._hass.states[item.entity]);
  }

  expansion(entityId) {
    const item = this._items().find((entry) => entry.entity === entityId);
    return item && this._opens(item) ? { view: { entity: entityId }, small: true } : null;
  }

  expandedContent(view) {
    const item = this._items().find((entry) => entry.entity === view.entity);
    if (!item || !this._opens(item)) return null;
    const accent = accentName(this._config.color);
    const { stateObj, name, icon } = describeEntity(this._hass, item);
    const a = stateObj.attributes || {};
    const features = toNumber(a.supported_features) || 0;
    const on = !['off', 'standby'].includes(stateObj.state);
    const data = { entity_id: item.entity };
    const button = (active, action, mdi, text) => `
      <button type="button" class="seg${active ? ' active' : ''}" aria-pressed="${active}" ${action}><span><ha-icon icon="${mdi}"></ha-icon>${escapeHtml(text)}</span></button>`;
    const muted = Boolean(a.is_volume_muted);
    const power = [
      features & (on ? MEDIA_FEATURES.TURN_OFF : MEDIA_FEATURES.TURN_ON)
        ? button(on, ui.action(`media_player.turn_${on ? 'off' : 'on'}`, data), 'mdi:power', this.t(`media.turn_${on ? 'off' : 'on'}`)) : '',
      on && features & MEDIA_FEATURES.VOLUME_MUTE
        ? button(muted, ui.action('media_player.volume_mute', { ...data, is_volume_muted: !muted }), 'mdi:volume-off', this.t('media.muted')) : '',
    ].join('');
    const volume = on ? volumeHtml(this, item.entity, stateObj, true) : '';
    const state = `<span class="device-state accent-${on ? accent : 'neutral'}">${escapeHtml(formatState(this._hass, stateObj))}</span>`;
    return {
      title: name,
      accent,
      head: ui.header({ icon, title: name, accent, extra: state }),
      body: `<div class="open-body device accent-${accent}">${power ? `<div class="device-power">${power}</div>` : ''}${volume}</div>`,
    };
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'title', selector: { text: {} } },
        { name: 'icon', selector: { icon: {} } },
        {
          name: 'color',
          selector: {
            select: {
              mode: 'dropdown',
              options: ACCENTS.map((value) => ({ value, label: lookup(null, `editor.colors.${value}`) || value })),
            },
          },
        },
        { name: 'entities', selector: { entity: { multiple: true } } },
        layoutField('entities', ['rows', 'tiles']),
        { name: 'expand', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.entities.${schema.name}`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const ids = Object.keys(hass?.states || {});
    const entities = ids.filter((id) => /^(light|switch)\./.test(id)).slice(0, 3);
    return { title: 'Bastide', icon: 'mdi:view-list', color: 'orange', entities };
  }

  getCardSize() {
    return 1 + Math.max(1, this._items().length);
  }

  // Tiles without a title need no frame around them.
  cardClasses() {
    if (this._config.layout !== 'tiles') return [];
    return ['fit', this._config.title ? '' : 'plain'];
  }

  // One large button per entity: a tap switches what can be switched, and
  // opens the details of the rest.
  _tilesHtml(items, accent) {
    const hass = this._hass;
    const tiles = items.map((item) => {
      const { stateObj, usable, canToggle, name, icon } = describeEntity(hass, item);
      const active = usable && !IDLE_STATES.includes(stateObj.state);
      let state = this.t('entities.missing');
      if (stateObj) state = usable ? formatState(hass, stateObj) : this.t('entities.unavailable');
      const action = canToggle
        ? `aria-pressed="${stateObj.state === 'on' ? 'true' : 'false'}" ${ui.action('homeassistant.toggle', { entity_id: item.entity })}`
        : `data-entity="${escapeHtml(item.entity)}"`;
      return `
        <button type="button" class="panel command accent-${accent}${active ? ' active' : ''}${this._opens(item) ? ' expands' : ''}" ${action}>
          <span class="command-top"><ha-icon icon="${escapeHtml(icon)}"></ha-icon><span class="command-state">${escapeHtml(state)}</span></span>
          <span class="command-text">
            <span class="name">${escapeHtml(name)}</span>
            ${item.secondary ? `<span class="state">${escapeHtml(item.secondary)}</span>` : ''}
          </span>
          ${this._opens(item) ? '<span class="corner" aria-hidden="true"></span>' : ''}
        </button>`;
    }).join('');
    return `<div class="tiles-root"><div class="panels">${tiles}</div></div>`;
  }

  // Entities given as `light.x` or as `{ entity, name, icon }`.
  _items() {
    const list = Array.isArray(this._config?.entities) ? this._config.entities : [];
    return list
      .map((item) => (typeof item === 'string' ? { entity: item } : item))
      .filter((item) => item && typeof item.entity === 'string' && item.entity.includes('.'));
  }

  watchedEntities() {
    return this._items().map((item) => item.entity);
  }

  renderContent() {
    const config = this._config;
    const accent = accentName(config.color);
    const items = this._items();
    this._accent = accent;
    const header = ui.header({ icon: config.icon || 'mdi:view-list', title: config.title || '', accent });
    if (!items.length) return header + ui.setup(this.t('entities.setup'));
    if (config.layout === 'tiles') return (config.title ? header : '') + this._tilesHtml(items, accent);
    return header + ui.list(entityRowsHtml(this, items, accent));
  }
}

/* ------------------------------------------------------------------------ */
/* 4d. Agenda card                                                          */
/* ------------------------------------------------------------------------ */

const AGENDA_STYLES = `
  .events {
    display: flex;
    flex-direction: column;
  }
  .event {
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 10px 0;
    border-bottom: 1px solid var(--divider-color);
  }
  .event:last-child { border-bottom: 0; }
  .event-date {
    width: 52px;
    flex-shrink: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 4px 0;
    border-radius: 8px;
    background: var(--bc-surface);
    border-top: 3px solid var(--accent);
  }
  .event-day {
    font-size: 11px;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
  }
  .event-num {
    font-size: 20px;
    line-height: 24px;
    font-weight: 600;
  }
  .event-text {
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
  }
  ha-card.hud .event-date { border-radius: 0; }
  ha-card.hud .event-num {
    font-family: var(--ha-font-family-heading, inherit);
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .event {
    transition: padding-left 0.2s ease;
  }
  ha-card.hud .event:hover { padding-left: 8px; }

  /* Swipe to hide: the row follows the finger, and a strip saying "Hide"
     grows in the space it leaves. */
  .swipe {
    position: relative;
    overflow: hidden;
    border-bottom: 1px solid var(--divider-color);
  }
  .swipe:last-of-type { border-bottom: 0; }
  .swipe .event {
    position: relative;
    border-bottom: 0;
    touch-action: pan-y;
    user-select: none;
    cursor: grab;
  }
  .swipe .event.dragging { cursor: grabbing; }
  .swipe-under {
    position: absolute;
    top: 0;
    bottom: 0;
    right: 0;
    width: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    overflow: hidden;
    white-space: nowrap;
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.06em;
    text-transform: uppercase;
    color: var(--accent);
    background: color-mix(in srgb, var(--accent) 16%, transparent);
  }
  .swipe-under.left { right: auto; left: 0; }
  .swipe-under ha-icon { --mdc-icon-size: 18px; flex-shrink: 0; }
  .swipe.ready .swipe-under {
    color: var(--text-primary-color, #fff);
    background: var(--accent);
  }
  .swipe.leaving {
    transition: max-height 0.25s ease 0.15s, opacity 0.25s ease 0.15s;
    opacity: 0;
  }
  .events .footer {
    margin-top: 4px;
    text-align: left;
    background: none;
    border-left: 0;
    border-right: 0;
    border-bottom: 0;
    cursor: pointer;
    font: inherit;
    font-size: 12px;
  }
  ha-card.hud .swipe-under { font-family: var(--ha-font-family-heading, inherit); font-style: italic; }

  /* Compact: no title, one line per event. */
  ha-card.compact .content { padding: 8px 16px; }
  ha-card.compact .events { min-height: 0; overflow: hidden; }
  ha-card.compact .event,
  ha-card.compact .swipe {
    box-sizing: border-box;
    flex: 0 1 44px;
    min-height: 25px;
    padding: 0;
    gap: 12px;
  }
  ha-card.compact .swipe { display: grid; grid-template-columns: minmax(0, 1fr); }
  ha-card.compact .swipe.leaving { min-height: 0; }
  ha-card.compact .event-date {
    width: 62px;
    flex-direction: row;
    align-items: baseline;
    gap: 7px;
    padding: 0;
    border: 0;
    background: none;
  }
  ha-card.compact .event-day {
    width: 30px;
    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0;
    color: var(--accent);
  }
  ha-card.compact .event-text {
    flex: 1;
    flex-direction: row;
    align-items: baseline;
    justify-content: space-between;
    gap: 10px;
  }
  ha-card.compact .event-text .name { min-width: 0; font-size: 16px; }
  ha-card.compact .event-text .state { flex-shrink: 0; font-size: 14px; white-space: nowrap; }
  ha-card.hud.compact .event-day { font-family: var(--ha-font-family-heading, inherit); font-size: 16px; font-weight: 700; }
  ha-card.hud.compact .event-num { font-size: 24px; }
  ha-card.hud.compact .event-text .name { font-size: 17px; }
`;

const CALENDAR_WEEKS = 3;
const WEEK_DAYS = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];

// Day the week starts on, as set in the Home Assistant profile: 0 is Sunday.
function firstWeekday(hass) {
  const chosen = WEEK_DAYS.indexOf(hass.locale?.first_weekday);
  if (chosen >= 0) return chosen;
  try {
    const locale = new Intl.Locale(hass.locale?.language || hass.language || 'en');
    return (locale.getWeekInfo?.() || locale.weekInfo).firstDay % 7;
  } catch (err) {
    return 1;
  }
}

const AGENDA_EXPANDED_STYLES = `
  .calendar { --line: 2px solid var(--divider-color); }
  .calendar .side-scroll { min-height: 0; }
  .weeks {
    height: 100%;
    display: grid;
    grid-template-columns: repeat(7, minmax(0, 1fr));
    grid-template-rows: auto repeat(${CALENDAR_WEEKS}, minmax(0, 1fr));
    gap: 6px;
  }
  .weekday { padding-left: 7px; font-size: 14px; line-height: 17px; font-weight: 600; color: var(--accent); }
  .weekday::first-letter { text-transform: uppercase; }
  .date {
    min-width: 0;
    min-height: 88px;
    box-sizing: border-box;
    padding: 4px 6px 6px;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 2px;
    border: var(--line);
    border-radius: 8px;
    background: var(--bc-surface);
  }
  .date.past { background: none; color: var(--secondary-text-color); }
  .date.today { border-color: var(--accent); }
  .date-top { display: flex; align-items: baseline; justify-content: space-between; gap: 4px; }
  .date-num { font-size: 18px; line-height: 24px; font-weight: 600; }
  .date-today { min-width: 0; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; font-size: 12px; font-weight: 600; color: var(--accent); }
  .date-event {
    min-width: 0;
    padding: 3px 7px 4px;
    display: flex;
    flex-direction: column;
    font-size: 13px;
    line-height: 16px;
    background: color-mix(in srgb, var(--accent) var(--bc-tint), transparent);
  }
  .date-event span, .date-line { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
  .date-name { font-size: 15px; line-height: 18px; font-weight: 600; }
  .date-lines { min-width: 0; display: flex; flex-direction: column; font-size: 12px; line-height: 16px; }
  .date-line { padding: 0 4px; margin-top: 1px; background: color-mix(in srgb, var(--accent) var(--bc-tint), transparent); }
  .date-more { color: var(--secondary-text-color); padding: 0 4px; }
  ha-card.hud .date { border-radius: 0; }
  ha-card.hud :is(.weekday, .date-num, .date-today, .date-name) { font-family: var(--ha-font-family-heading, inherit); }
  ha-card.hud .weekday { font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; }
  ha-card.hud .date-num { font-size: 21px; font-style: italic; font-weight: 800; }
  ha-card.hud .date-today { font-size: 13px; font-weight: 700; text-transform: uppercase; }
  ha-card.hud .date-name { font-size: 16px; font-weight: 700; letter-spacing: 0.04em; text-transform: uppercase; }
  .open-head .header { gap: 20px; }
  .expanded.narrow .weeks { min-width: 720px; }
`;

class BastideAgendaCard extends BastideCard {
  static get styles() {
    return AGENDA_STYLES;
  }

  static get expandedStyles() {
    return AGENDA_EXPANDED_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entities', selector: { entity: { multiple: true, filter: { domain: 'calendar' } } } },
        { name: 'title', selector: { text: {} } },
        {
          name: 'color',
          selector: {
            select: {
              mode: 'dropdown',
              options: ACCENTS.map((value) => ({ value, label: lookup(null, `editor.colors.${value}`) || value })),
            },
          },
        },
        {
          type: 'grid',
          name: '',
          schema: [
            { name: 'days', selector: { number: { min: 1, max: 60, step: 1, mode: 'box' } } },
            { name: 'max_events', selector: { number: { min: 1, max: 20, step: 1, mode: 'box' } } },
          ],
        },
        { name: 'swipe_to_hide', selector: { boolean: {} } },
        { name: 'compact', selector: { boolean: {} } },
        { name: 'expand', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.agenda.${schema.name}`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const calendar = Object.keys(hass?.states || {}).find((id) => id.startsWith('calendar.'));
    return calendar ? { entities: [calendar] } : {};
  }

  getCardSize() {
    return 4;
  }

  edgeAccent() {
    return accentName(this._config?.color, 'violet');
  }

  cardClasses() {
    return this._config.compact ? ['fit', 'compact'] : [];
  }

  watchedEntities() {
    return entityList(this._config?.entities);
  }

  set hass(hass) {
    super.hass = hass;
    this._maybeFetch();
  }

  setConfig(config) {
    super.setConfig(config);
    this._fetchedAt = 0;
    this._maybeFetch();
  }

  // Events are read through the Home Assistant calendar API, at most every
  // 10 minutes, or right away when a calendar starts or ends an event.
  _maybeFetch() {
    if (!this._hass || !this._config || this._fetching) return;
    const calendars = entityList(this._config.entities);
    if (!calendars.length) return;
    const signature = calendars.map((id) => this._hass.states[id]?.last_changed).join('|');
    const stale = Date.now() - (this._fetchedAt || 0) > 10 * 60 * 1000;
    if (!stale && signature === this._signature) return;
    this._signature = signature;
    this._fetch(calendars);
  }

  // Events of the calendars between two dates, oldest first.
  async _read(calendars, start, end) {
    const range = `start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
    const lists = await Promise.all(calendars.map((id) => this._hass.callApi('GET', `calendars/${id}?${range}`)));
    return lists.flatMap((list, index) => list.map((event) => {
      const startText = event.start?.dateTime || event.start?.date || '';
      return {
        // Identifies one occurrence across fetches, for hiding it.
        key: `${calendars[index]}|${event.uid || event.summary || ''}|${event.recurrence_id || startText}`,
        title: event.summary || '',
        allDay: Boolean(event.start?.date && !event.start?.dateTime),
        start: new Date(event.start?.dateTime || `${event.start?.date}T00:00:00`),
        end: new Date(event.end?.dateTime || `${event.end?.date}T00:00:00`),
        location: event.location || '',
      };
    })).sort((a, b) => a.start - b.start);
  }

  expansion() {
    // The end of a swipe is not a tap.
    if (Date.now() - (this._swipedAt || 0) < 400) return null;
    return this._config.expand && entityList(this._config.entities).length ? { view: {} } : null;
  }

  expandsWhole() {
    return Boolean(this._config.expand && entityList(this._config.entities).length);
  }

  // Three whole weeks, this one first, read again after ten minutes.
  async _syncWeeks(start, end) {
    const calendars = entityList(this._config.entities);
    const key = `${+start}|${calendars.join()}|${calendars.map((id) => this._hass.states[id]?.last_changed).join()}`;
    if (key === this._weeksKey && Date.now() - this._weeksAt < 10 * 60000) return;
    this._weeksKey = key;
    this._weeksAt = Date.now();
    try {
      const events = await this._read(calendars, start, end);
      if (key !== this._weeksKey) return;
      this._weeks = events;
    } catch (err) {
      this._weeksAt = 0;
      this._weeks = null;
      return;
    }
    if (expanded.card === this) expanded.update();
  }

  expandedContent() {
    const hass = this._hass;
    const t = (key, vars) => this.t(`agenda.${key}`, vars);
    const accent = this.edgeAccent();
    const name = this._config.title || t('title');
    const locale = hass.locale?.language || hass.language || 'en';
    const write = (options) => new Intl.DateTimeFormat(locale, options);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const day = (shift) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + shift);
    const before = (today.getDay() - firstWeekday(hass) + 7) % 7;
    const days = Array.from({ length: CALENDAR_WEEKS * 7 }, (_, i) => day(i - before));
    const end = day(CALENDAR_WEEKS * 7 - before);
    this._syncWeeks(days[0], end);

    const hidden = this._config.swipe_to_hide ? agendaHidden() : {};
    const events = (this._weeks || []).filter((event) => !hidden[event.key]);
    const time = write({ hour: '2-digit', minute: '2-digit' });
    // A 12-hour clock leaves no room for the end of the event.
    const short = time.resolvedOptions().hour12;
    const weekday = write({ weekday: 'long' });
    const cells = days.map((date, i) => {
      const next = days[i + 1] || end;
      const list = events.filter((event) => event.start < next && (event.end > date || (event.start >= date && event.start <= event.end)));
      // Over several days: the hour it starts on the first, the hour it ends on the last.
      const when = (event) => {
        const [starts, ends] = [event.start >= date, event.end <= next];
        if (event.allDay || (!starts && !ends)) return t('whole_day');
        if (!ends) return `${time.format(event.start)} →`;
        if (!starts) return `→ ${time.format(event.end)}`;
        return `${time.format(event.start)}${short ? '' : ` – ${time.format(event.end)}`}`;
      };
      let inner = '';
      if (list.length === 1) {
        inner = `<div class="date-event"><span class="date-name">${escapeHtml(list[0].title)}</span><span>${escapeHtml(when(list[0]))}</span></div>`;
      } else if (list.length) {
        const shown = list.length > 3 ? 2 : list.length;
        const line = (event) => `<span class="date-line">${event.allDay || event.start < date ? '' : `${escapeHtml(time.format(event.start))} `}${escapeHtml(event.title)}</span>`;
        inner = `<div class="date-lines">${list.slice(0, shown).map(line).join('')}${list.length > shown
          ? `<span class="date-more">${escapeHtml(t('more', { count: list.length - shown }))}</span>` : ''}</div>`;
      }
      const isToday = +date === +today;
      return `
        <div class="date${date < today ? ' past' : ''}${isToday ? ' today' : ''}">
          <span class="date-top"><span class="date-num">${date.getDate()}</span>${isToday ? `<span class="date-today">${escapeHtml(t('today'))}</span>` : ''}</span>
          ${inner}
        </div>`;
    }).join('');
    const names = days.slice(0, 7).map((date) => `<span class="weekday">${escapeHtml(weekday.format(date))}</span>`).join('');
    const span = write({ day: 'numeric', month: 'long' });
    const period = t('period', { start: span.format(days[0]), end: span.format(days[days.length - 1]) });
    return {
      title: name,
      accent,
      head: ui.header({ icon: 'mdi:calendar', title: name, accent, extra: `<span class="open-note">${escapeHtml(period)}</span>` }),
      body: `<div class="open-body calendar accent-${accent}"><div class="side-scroll"><div class="weeks">${names}${cells}</div></div></div>`,
    };
  }

  // On a phone, the three weeks are wider than the panel: start on today.
  expandedDrawn(el) {
    const { view } = expanded;
    const today = el.querySelector('.date.today');
    if (view.placed || !today) return;
    view.placed = true;
    const weeks = today.closest('.side-scroll');
    const zoom = zoomOf(weeks);
    weeks.scrollLeft = (today.getBoundingClientRect().left - weeks.getBoundingClientRect().left) / zoom - weeks.clientWidth / 2 + today.offsetWidth / 2;
  }

  async _fetch(calendars) {
    this._fetching = true;
    const days = toNumber(this._config.days) || 7;
    const start = new Date();
    const end = new Date(start.getTime() + days * 24 * 3600 * 1000);
    try {
      this._events = await this._read(calendars, start, end);
      this._error = false;
    } catch (err) {
      this._error = true;
    }
    this._fetchedAt = Date.now();
    this._fetching = false;
    this._renderKey = '';
    this._render();
  }

  renderContent() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`agenda.${key}`, vars);
    const accent = accentName(config.color, 'violet');
    const compact = Boolean(config.compact);
    const header = compact ? '' : ui.header({ icon: 'mdi:calendar', title: config.title || t('title'), accent });
    if (!entityList(config.entities).length) return header + ui.setup(t('setup'));
    if (this._error) return header + ui.setup(t('error'));
    if (!this._events) return header;

    const locale = hass.locale?.language || hass.language || 'en';
    const day = new Intl.DateTimeFormat(locale, { weekday: 'short' });
    const time = new Intl.DateTimeFormat(locale, { hour: '2-digit', minute: '2-digit' });
    const max = toNumber(config.max_events) || 5;
    const swipe = Boolean(config.swipe_to_hide);
    const hidden = swipe ? agendaHidden() : {};
    const visible = this._events.filter((event) => !hidden[event.key]);
    const hiddenCount = this._events.length - visible.length;
    const events = visible.slice(0, max);
    const showAgain = hiddenCount
      ? `<button type="button" class="footer" data-local="unhide">${escapeHtml(
        hiddenCount === 1 ? t('hidden_one') : t('hidden_other', { count: hiddenCount }),
      )}</button>`
      : '';
    if (!events.length) {
      const empty = ui.setup(t('empty', { days: toNumber(config.days) || 7 }));
      return `${header}${empty}${showAgain ? `<div class="events accent-${accent}">${showAgain}</div>` : ''}`;
    }

    const rows = events.map((event) => {
      const when = event.allDay ? t('all_day') : `${time.format(event.start)} – ${time.format(event.end)}`;
      const detail = event.location && !compact ? `${when} · ${event.location}` : when;
      const row = `
        <div class="event">
          <div class="event-date">
            <span class="event-day">${escapeHtml(day.format(event.start).replace('.', ''))}</span>
            <span class="event-num">${event.start.getDate()}</span>
          </div>
          <div class="event-text">
            <span class="name">${escapeHtml(event.title)}</span>
            <span class="state">${escapeHtml(detail)}</span>
          </div>
        </div>`;
      if (!swipe) return row;
      return `
        <div class="swipe" data-key="${escapeHtml(event.key)}" data-end="${event.end.getTime()}">
          <div class="swipe-under"><ha-icon icon="mdi:eye-off-outline"></ha-icon><span>${escapeHtml(t('hide'))}</span></div>
          ${row}
        </div>`;
    }).join('');
    return `${header}<div class="events accent-${accent}">${rows}${showAgain}</div>`;
  }

  onLocal(action) {
    if (action !== 'unhide' || !this._events) return;
    const hidden = agendaHidden();
    for (const event of this._events) delete hidden[event.key];
    saveAgendaHidden(hidden);
    this._renderKey = '';
    this._render();
  }

  // Swiping a row sideways past a third of its width hides the event. The
  // row only follows horizontal moves, so the page still scrolls vertically.
  _bindSwipe() {
    if (this._swipeBound) return;
    this._swipeBound = true;
    const root = this.shadowRoot;
    let drag = null;
    const reset = (wrap, row, under) => {
      row.style.transition = 'transform 0.2s ease';
      row.style.transform = '';
      under.style.transition = 'width 0.2s ease';
      under.style.width = '0';
      wrap.classList.remove('ready');
      row.classList.remove('dragging');
    };
    root.addEventListener('pointerdown', (ev) => {
      if (ev.button !== 0) return;
      const wrap = ev.target.closest('.swipe');
      if (!wrap || wrap.classList.contains('leaving')) return;
      drag = {
        wrap,
        row: wrap.querySelector('.event'),
        under: wrap.querySelector('.swipe-under'),
        id: ev.pointerId,
        x: ev.clientX,
        y: ev.clientY,
        zoom: zoomOf(wrap),
        dx: 0,
        active: false,
      };
    });
    root.addEventListener('pointermove', (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const dx = (ev.clientX - drag.x) / drag.zoom;
      const dy = (ev.clientY - drag.y) / drag.zoom;
      if (!drag.active) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          drag = null;
          return;
        }
        if (Math.abs(dx) < 10) return;
        drag.active = true;
        drag.row.setPointerCapture?.(ev.pointerId);
        drag.row.classList.add('dragging');
        drag.row.style.transition = 'none';
        drag.under.style.transition = 'none';
      }
      drag.dx = dx;
      drag.row.style.transform = `translateX(${dx}px)`;
      drag.under.classList.toggle('left', dx > 0);
      drag.under.style.width = `${Math.abs(dx)}px`;
      drag.wrap.classList.toggle('ready', Math.abs(dx) > drag.wrap.offsetWidth / 3);
    });
    const end = (ev) => {
      if (!drag || ev.pointerId !== drag.id) return;
      const { wrap, row, under, dx, active } = drag;
      drag = null;
      if (!active) return;
      this._swipedAt = Date.now();
      if (ev.type === 'pointercancel' || Math.abs(dx) <= wrap.offsetWidth / 3) {
        reset(wrap, row, under);
        return;
      }
      // Slide out, fold the row, then redraw without it.
      const width = wrap.offsetWidth;
      row.style.transition = 'transform 0.18s ease-in';
      row.style.transform = `translateX(${dx > 0 ? width : -width}px)`;
      under.style.transition = 'width 0.18s ease-in';
      under.style.width = `${width}px`;
      wrap.style.maxHeight = `${wrap.offsetHeight}px`;
      requestAnimationFrame(() => {
        wrap.classList.add('leaving');
        wrap.style.maxHeight = '0';
      });
      const hidden = agendaHidden();
      hidden[wrap.dataset.key] = Number(wrap.dataset.end) || Date.now() + 24 * 3600 * 1000;
      saveAgendaHidden(hidden);
      setTimeout(() => {
        this._renderKey = '';
        this._render();
      }, 420);
    };
    root.addEventListener('pointerup', end);
    root.addEventListener('pointercancel', end);
  }

  _render() {
    super._render();
    if (this._config?.swipe_to_hide) this._bindSwipe();
  }
}

// Hidden agenda events, kept in this browser only, as { key: end time (ms) }.
// Events whose end has passed are forgotten.
const AGENDA_HIDDEN_KEY = 'bastide-agenda-hidden';

function agendaHidden() {
  let hidden = {};
  try {
    hidden = JSON.parse(localStorage.getItem(AGENDA_HIDDEN_KEY) || '{}') || {};
  } catch (err) {
    hidden = {};
  }
  const now = Date.now();
  for (const [key, end] of Object.entries(hidden)) if (!(end > now)) delete hidden[key];
  return hidden;
}

function saveAgendaHidden(hidden) {
  try {
    localStorage.setItem(AGENDA_HIDDEN_KEY, JSON.stringify(hidden));
  } catch (err) {
    // Private browsing or full storage: the event comes back on the next redraw.
  }
}

/* ------------------------------------------------------------------------ */
/* 4e. History and statistics helpers                                       */
/* ------------------------------------------------------------------------ */

// History points as { t (ms), s (state), a (attributes or null) }, oldest first.
function historyPoints(list) {
  return (list || []).map((item) => {
    const seconds = item.lu ?? item.lc;
    return {
      t: seconds != null ? seconds * 1000 : Date.parse(item.last_updated || item.last_changed),
      s: item.s ?? item.state,
      a: item.a ?? item.attributes ?? null,
    };
  }).sort((x, y) => x.t - y.t);
}

// A day of readings as averages over 20 minutes: a sensor that wavers by a
// tenth of a degree then draws a calm line.
function evenSteps(points, start, end) {
  const size = 20 * 60000;
  const steps = [];
  for (let from = start; from < end; from += size) {
    let [sum, time] = [0, 0];
    points.forEach((point, i) => {
      const a = Math.max(point.t, from);
      const b = Math.min(points[i + 1]?.t ?? end, from + size, end);
      if (b <= a) return;
      sum += point.value * (b - a);
      time += b - a;
    });
    if (time) steps.push({ t: steps.length ? from + size / 2 : Math.max(points[0].t, start), value: sum / time });
  }
  return steps;
}

async function fetchHistory(hass, entityIds, start, end, withAttributes) {
  const ids = entityIds.filter(Boolean);
  if (!ids.length) return {};
  const result = await hass.callWS({
    type: 'history/history_during_period',
    start_time: start.toISOString(),
    end_time: end.toISOString(),
    entity_ids: ids,
    minimal_response: !withAttributes,
    no_attributes: !withAttributes,
    significant_changes_only: false,
  });
  const out = {};
  for (const id of ids) out[id] = historyPoints(result?.[id]);
  return out;
}

// Long-term statistics as { start (ms), mean, change }, oldest first.
async function fetchStatistics(hass, ids, start, end, period) {
  const list = [...new Set(ids.filter(Boolean))];
  if (!list.length) return {};
  const result = await hass.callWS({
    type: 'recorder/statistics_during_period',
    start_time: start.toISOString(),
    end_time: end.toISOString(),
    statistic_ids: list,
    period,
    types: ['mean', 'change'],
  });
  const out = {};
  for (const id of list) {
    out[id] = (result?.[id] || []).map((row) => ({
      start: typeof row.start === 'number' ? row.start : Date.parse(row.start),
      mean: row.mean ?? null,
      change: row.change ?? null,
    }));
  }
  return out;
}

// The point in effect at time `t`: the last one at or before it.
function pointAt(points, t) {
  let found = null;
  for (const point of points || []) {
    if (point.t > t) break;
    found = point;
  }
  return found;
}

// Spans of constant value between start and end, from one or more step series.
function combinedSpans(start, end, seriesList, combine) {
  const times = new Set([start]);
  for (const series of seriesList) {
    for (const point of series || []) if (point.t > start && point.t < end) times.add(point.t);
  }
  const spans = [];
  for (const t of [...times].sort((a, b) => a - b)) {
    const value = combine(seriesList.map((series) => pointAt(series, t)));
    const last = spans[spans.length - 1];
    if (last && last.value === value) continue;
    if (last) last.to = t;
    spans.push({ from: t, to: end, value });
  }
  return spans;
}

// Removes spans shorter than `minMs` (an automation passing through a state
// for a few seconds), then joins neighbours that end up with the same value.
function mergeShortSpans(spans, minMs) {
  const out = [];
  for (const span of spans) {
    const last = out[out.length - 1];
    if (last && (span.to - span.from < minMs || last.value === span.value)) {
      last.to = span.to;
      continue;
    }
    out.push({ ...span });
  }
  if (out.length > 1 && out[0].to - out[0].from < minMs) {
    out[1].from = out[0].from;
    out.shift();
  }
  return out;
}

// Time-weighted mean of a numeric step series.
function timeMean(points, start, end) {
  let total = 0;
  let weight = 0;
  const spans = combinedSpans(start, end, [points], ([p]) => (p ? toNumber(p.s) : null));
  for (const span of spans) {
    if (span.value === null) continue;
    total += span.value * (span.to - span.from);
    weight += span.to - span.from;
  }
  return weight ? total / weight : null;
}

function linearFit(xs, ys) {
  const n = xs.length;
  const mx = xs.reduce((a, b) => a + b, 0) / n;
  const my = ys.reduce((a, b) => a + b, 0) / n;
  let sxy = 0;
  let sxx = 0;
  for (let i = 0; i < n; i += 1) {
    sxy += (xs[i] - mx) * (ys[i] - my);
    sxx += (xs[i] - mx) ** 2;
  }
  const slope = sxx ? sxy / sxx : 0;
  return { slope, intercept: my - slope * mx };
}

function median(values) {
  const sorted = [...values].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}

// Round tick values covering [min, max].
function niceTicks(min, max, step) {
  const ticks = [];
  for (let v = Math.ceil(min / step) * step; v <= max + 1e-9; v += step) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

const pct = (value) => `${value.toFixed(2)}%`;

const CHART_STYLES = `
  .content {
    --bc-hp: var(--bastide-heat-pump-color, var(--bc-blue));
    --bc-boiler: var(--bastide-boiler-color, var(--bc-orange));
  }
  .intro, .panel-sub {
    margin: 0;
    font-size: 13px;
    line-height: 19px;
    color: var(--secondary-text-color);
  }
  .block {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .block-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 6px 16px;
  }
  .block-title {
    margin: 0;
    font-size: 15px;
    font-weight: 600;
  }
  ha-card.hud .block-title {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 18px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .legend {
    display: flex;
    flex-wrap: wrap;
    gap: 6px 14px;
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .legend > span {
    display: inline-flex;
    align-items: center;
    gap: 6px;
  }
  .key-line { width: 18px; height: 3px; }
  .key-dash { width: 18px; height: 0; border-top: 2px dashed; }
  .key-dot { width: 10px; height: 10px; border-radius: 50%; }
  .key-box { width: 12px; height: 12px; }
  .chart {
    display: flex;
    gap: 8px;
  }
  .axis-y {
    position: relative;
    width: 44px;
    flex-shrink: 0;
  }
  .axis-y span, .axis-x span {
    position: absolute;
    white-space: nowrap;
    font-size: 11px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .axis-y span {
    right: 0;
    transform: translateY(-50%);
  }
  .plot {
    position: relative;
    flex: 1;
    min-width: 0;
  }
  .plot svg {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
  }
  .grid-line {
    position: absolute;
    left: 0;
    right: 0;
    height: 1px;
    background: var(--divider-color);
  }
  .band {
    position: absolute;
    left: 0;
    right: 0;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
  }
  .shade {
    position: absolute;
    top: 0;
    bottom: 0;
  }
  .shade.off, .key-box.off {
    background: repeating-linear-gradient(135deg,
      color-mix(in srgb, var(--primary-text-color) 10%, transparent) 0 3px, transparent 3px 7px);
  }
  .axis-x {
    position: relative;
    height: 16px;
    margin-left: 52px;
  }
  .axis-x.two-lines {
    height: 30px;
    container-type: inline-size;
  }
  .axis-x .tick {
    display: flex;
    flex-direction: column;
    align-items: center;
    line-height: 14px;
    transform: translateX(-50%);
  }
  .axis-x .tick > span {
    position: static;
  }
  .axis-x .tick-day {
    font-weight: 600;
  }
  @container (max-width: 260px) {
    .axis-x .tick.minor { display: none; }
  }
  .pt {
    position: absolute;
    width: 10px;
    height: 10px;
    margin: -5px 0 0 -5px;
    border-radius: 50%;
    box-shadow: 0 0 0 2px var(--ha-card-background, var(--card-background-color, #fff));
  }
  .pt-label {
    position: absolute;
    white-space: nowrap;
    font-size: 13px;
    font-weight: 700;
  }
  .balance-mark {
    position: absolute;
    bottom: 0;
    width: 10px;
    height: 10px;
    border: 2px solid var(--primary-text-color);
    border-radius: 50%;
    box-sizing: border-box;
    transform: translate(-50%, 50%);
  }
  .chart-notes {
    display: flex;
    flex-direction: column;
    gap: 4px;
    margin: 10px 0 0 52px;
    padding: 0;
    list-style: none;
    font-size: 12px;
    line-height: 17px;
    color: var(--secondary-text-color);
  }
  .chart-notes li {
    display: flex;
    align-items: baseline;
    gap: 8px;
  }
  .note-key {
    flex-shrink: 0;
    width: 10px;
    height: 10px;
    box-sizing: border-box;
    transform: translateY(1px);
  }
  .note-key.line {
    height: 2px;
    width: 14px;
    transform: translateY(-3px);
    background: color-mix(in srgb, var(--primary-text-color) 55%, transparent);
  }
  .note-key.ring {
    border: 2px solid var(--primary-text-color);
    border-radius: 50%;
  }
  .strip-row {
    display: flex;
    align-items: center;
    gap: 8px;
  }
  .strip-label {
    width: 44px;
    flex-shrink: 0;
    text-align: right;
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .strip-bar {
    flex: 1;
    min-width: 0;
    height: 24px;
    position: relative;
  }
  .strip-seg {
    position: absolute;
    top: 0;
    bottom: 0;
    display: flex;
    align-items: center;
    padding-left: 6px;
    box-sizing: border-box;
    overflow: hidden;
    white-space: nowrap;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    border-right: 2px solid var(--ha-card-background, var(--card-background-color, #fff));
  }
  .kpis {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(130px, 1fr));
    gap: 10px;
  }
  .kpi {
    display: flex;
    flex-direction: column;
    gap: 2px;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--bc-surface);
    border-top: 4px solid var(--kpi);
  }
  .kpi-label, .kpi-note {
    font-size: 12px;
    color: var(--secondary-text-color);
  }
  .kpi-value {
    font-size: 28px;
    line-height: 32px;
    font-weight: 600;
  }
  .kpi-unit {
    font-size: 14px;
    color: var(--secondary-text-color);
  }
  ha-card.hud .kpi { border-radius: 0; }
  ha-card.hud .kpi-value {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 34px;
    font-style: italic;
    font-weight: 800;
  }
  .multiples {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
    gap: 12px;
  }
  .multiple {
    display: flex;
    flex-direction: column;
    gap: 6px;
    padding: 10px 12px;
    border-radius: 10px;
    background: var(--bc-surface);
    border-top: 4px solid var(--divider-color);
  }
  .multiple.flag { border-top-color: var(--bc-yellow); }
  .multiple-head {
    display: flex;
    flex-wrap: wrap;
    align-items: baseline;
    justify-content: space-between;
    gap: 4px 8px;
  }
  ha-card.hud .multiple { border-radius: 0; }
  .table-wrap { overflow-x: auto; }
  table.data {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }
  table.data th {
    text-align: left;
    padding: 6px 10px 6px 0;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--secondary-text-color);
    border-bottom: 2px solid var(--divider-color);
  }
  table.data td, table.data tbody th {
    padding: 8px 10px 8px 0;
    vertical-align: top;
    border-bottom: 1px solid var(--divider-color);
  }
  table.data tbody th {
    text-transform: none;
    letter-spacing: 0;
    font-size: 13px;
    color: var(--primary-text-color);
  }
  table.data td.num {
    text-align: right;
    font-variant-numeric: tabular-nums;
    font-weight: 600;
  }
  .verdict {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    white-space: nowrap;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    --mdc-icon-size: 16px;
  }
  .verdict.ok { color: var(--bc-green); }
  .verdict.check { color: var(--bc-yellow); }
  .verdict.fail { color: var(--bc-orange); }
  .verdict.info { color: var(--secondary-text-color); }
  table.data small {
    font-size: 11px;
    color: var(--secondary-text-color);
  }
  .kind {
    display: inline-block;
    width: 9px;
    height: 9px;
    margin-right: 8px;
    transform: rotate(45deg);
  }
  .note-box {
    margin: 0;
    padding: 10px 12px;
    border: 1px solid var(--divider-color);
    border-radius: 8px;
    font-size: 13px;
    line-height: 19px;
  }
  ha-card.hud .note-box { border-radius: 0; }
  .bars {
    display: flex;
    flex-direction: column;
    gap: 10px;
  }
  .bar-line {
    display: flex;
    align-items: center;
    gap: 10px;
  }
  .bar {
    height: 18px;
    border-radius: 0 4px 4px 0;
  }
  .bar-value {
    font-size: 14px;
    font-weight: 700;
    white-space: nowrap;
  }
  .columns {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 24px;
  }
  .season-title {
    margin: 0;
    display: flex;
    align-items: center;
    gap: 8px;
    padding-bottom: 6px;
    border-bottom: 2px solid var(--accent);
    font-size: 16px;
    font-weight: 700;
    --mdc-icon-size: 20px;
  }
  .season-title ha-icon { color: var(--accent); }
  ha-card.hud .season-title {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 20px;
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  .stats {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 10px;
  }
`;

// Draws a time chart: grid lines, optional shaded spans and band, SVG paths.
function timeChart({ height, ticks, yOf, paths = '', shades = '', band = '', overlays = '', label }) {
  const grid = ticks.map((tick) => `<span class="grid-line" style="top: ${pct(yOf(tick.value))}"></span>`).join('');
  const axis = ticks.map((tick) => `<span style="top: ${pct(yOf(tick.value))}">${escapeHtml(tick.label)}</span>`).join('');
  return `
    <div class="chart">
      <div class="axis-y" style="height: ${height}px" aria-hidden="true">${axis}</div>
      <div class="plot" style="height: ${height}px" role="img" aria-label="${escapeHtml(label)}">
        ${shades}${band}${grid}
        <svg viewBox="0 0 1000 100" preserveAspectRatio="none" aria-hidden="true">${paths}</svg>
        ${overlays}
      </div>
    </div>`;
}

function svgPath(d, colour, width = 2, dashed = false) {
  return `<path d="${d}" fill="none" stroke="${colour}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"
    ${dashed ? 'stroke-dasharray="6 4"' : ''} vector-effect="non-scaling-stroke"></path>`;
}

/* ------------------------------------------------------------------------ */
/* 4f. Heating check card                                                   */
/* ------------------------------------------------------------------------ */

const HEATING_PERIODS = [24, 48, 168];

class BastideHeatingCard extends BastideCard {
  static get styles() {
    return CHART_STYLES;
  }

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 14;
  }

  edgeAccent() {
    return 'orange';
  }

  // The card reads the history on a timer instead of redrawing on every change.
  watchedEntities() {
    return [];
  }

  set hass(hass) {
    super.hass = hass;
    this._maybeFetch();
  }

  setConfig(config) {
    super.setConfig(config);
    this._hours = this._hours || toNumber(config.hours) || 48;
    this._fetchedAt = 0;
    this._maybeFetch();
  }

  onLocal(action) {
    if (!action.startsWith('hours:')) return;
    this._hours = Number(action.slice(6));
    this._data = null;
    this._fetchedAt = 0;
    this._renderKey = '';
    this._render();
    this._maybeFetch();
  }

  _maybeFetch() {
    if (!this._hass || !this._config || this._fetching) return;
    if (Date.now() - (this._fetchedAt || 0) < 5 * 60 * 1000) return;
    this._fetch();
  }

  async _fetch() {
    this._fetching = true;
    const config = this._config;
    const end = new Date();
    const start = new Date(end.getTime() - this._hours * 3600 * 1000);
    try {
      const plain = await fetchHistory(this._hass, [
        config.outdoor_entity, config.boiler_threshold_entity, config.heat_pump_threshold_entity,
        config.heat_pump_mode_entity, config.boiler_entity, config.presence_entity,
      ], start, end, false);
      const rooms = await fetchHistory(this._hass, entityList(config.rooms), start, end, true);
      this._data = { start: start.getTime(), end: end.getTime(), plain, rooms };
      this._error = false;
    } catch (err) {
      this._error = true;
    }
    this._fetchedAt = Date.now();
    this._fetching = false;
    this._renderKey = '';
    this._render();
  }

  renderContent() {
    const config = this._config;
    const t = (key, vars) => this.t(`heating.${key}`, vars);
    const periods = HEATING_PERIODS.map((hours) => `
      <button type="button" class="seg${hours === this._hours ? ' active' : ''}" aria-pressed="${hours === this._hours}"
        data-local="hours:${hours}"><span>${escapeHtml(t(`period_${hours}`))}</span></button>`).join('');
    const header = ui.header({
      icon: 'mdi:radiator',
      title: config.title || t('title'),
      accent: 'orange',
      extra: `<div class="segmented accent-orange" role="group" aria-label="${escapeHtml(t('period'))}">${periods}</div>`,
    });
    if (this._error) return header + ui.setup(t('error'));
    if (!this._data) return header + ui.setup(t('loading'));
    return header + this._body();
  }

  _body() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`heating.${key}`, vars);
    const { start, end, plain, rooms } = this._data;
    const span = end - start;
    const xOf = (time) => ((time - start) / span) * 1000;
    const leftOf = (time) => pct(((time - start) / span) * 100);
    const unit = hass.config?.unit_system?.temperature || '°C';
    const temp = (value, digits) => formatTemperature(hass, value, unit, digits);
    const num = (point) => (point ? toNumber(point.s) : null);

    const outdoor = (plain[config.outdoor_entity] || []).filter((p) => toNumber(p.s) !== null);
    const lows = plain[config.boiler_threshold_entity] || [];
    const highs = plain[config.heat_pump_threshold_entity] || [];
    const fixed = toNumber(config.switch_over) ?? CLIMATE_DEFAULTS.switch_over;
    const lowAt = (time) => num(pointAt(lows, time)) ?? fixed;
    const highAt = (time) => num(pointAt(highs, time)) ?? lowAt(time);

    // Which source heats, over time: the boiler thermostat on wins; the heat
    // pumps count when their common mode allows it and a room thermostat is on.
    const heatStates = config.heat_pump_heat_states || ['Heat only'];
    const coolStates = config.heat_pump_cool_states || ['Cool only'];
    const roomSeries = entityList(config.rooms).map((id) => rooms[id] || []);
    const sources = mergeShortSpans(combinedSpans(start, end, [plain[config.heat_pump_mode_entity], plain[config.boiler_entity], ...roomSeries], ([mode, boiler, ...thermostats]) => {
      if (boiler && ['heat', 'on'].includes(boiler.s)) return 'boiler';
      const anyRoom = (state) => !roomSeries.length || thermostats.some((p) => p && p.s === state);
      if (mode && heatStates.includes(mode.s) && anyRoom('heat')) return 'pac';
      if (mode && coolStates.includes(mode.s) && anyRoom('cool')) return 'cool';
      return 'off';
    }), 120000);
    const presence = config.presence_entity
      ? mergeShortSpans(combinedSpans(start, end, [plain[config.presence_entity]], ([p]) => (p && isUsable({ state: p.s }) ? p.s : null)), 60000)
      : [];

    // What the automation did, newest first, each switch checked against the thresholds.
    const entries = [];
    for (let i = 1; i < sources.length; i += 1) {
      const now = sources[i];
      const before = sources[i - 1];
      const out = num(pointAt(outdoor, now.from));
      let what = `start_${now.value}`;
      if (now.value === 'boiler' && before.value === 'pac') what = 'to_boiler';
      if (now.value === 'pac' && before.value === 'boiler') what = 'back_pac';
      let status = 'info';
      let why = out === null ? '' : t('why_outdoor', { value: temp(out, 1) });
      if (out !== null && now.value === 'boiler') {
        status = out <= highAt(now.from) ? 'ok' : 'check';
        if (status === 'check') why = t('why_check_boiler', { value: temp(out, 1) });
      }
      if (out !== null && now.value === 'pac') {
        status = out >= lowAt(now.from) ? 'ok' : 'check';
        if (status === 'check') why = t('why_check_pac', { value: temp(out, 1) });
      }
      entries.push({ time: now.from, kind: now.value, what: t(what), why, status });
    }
    for (let i = 1; i < presence.length; i += 1) {
      if (presence[i].value === null) continue;
      entries.push({ time: presence[i].from, kind: 'mode', what: t('mode_change', { mode: presence[i].value }), why: '', status: 'info' });
    }
    entries.sort((a, b) => b.time - a.time);
    const switches = entries.filter((e) => e.kind !== 'mode' && e.status !== 'info');
    const toCheck = entries.filter((e) => e.status === 'check').length;

    // Key figures.
    const hoursOf = (value) => sources.filter((s) => s.value === value).reduce((a, s) => a + s.to - s.from, 0) / 3600000;
    const outdoorMean = timeMean(outdoor, start, end);
    const kpi = (label, value, unitText, note, colour) => `
      <div class="kpi" style="--kpi: ${colour}">
        <span class="kpi-label">${escapeHtml(label)}</span>
        <span class="kpi-value">${escapeHtml(value)}<span class="kpi-unit">${escapeHtml(unitText)}</span></span>
        <span class="kpi-note">${escapeHtml(note)}</span>
      </div>`;
    const kpis = `<div class="kpis">
      ${kpi(t('kpi_outdoor'), outdoorMean === null ? '—' : formatNumber(hass, outdoorMean, 1), ` ${unit}`, t(`period_note_${this._hours}`), 'var(--secondary-text-color)')}
      ${kpi(t('kpi_hp'), formatNumber(hass, hoursOf('pac'), 0), ' h', t('kpi_running'), 'var(--bc-hp)')}
      ${kpi(t('kpi_boiler'), formatNumber(hass, hoursOf('boiler'), 0), ' h', t('kpi_running'), 'var(--bc-boiler)')}
      ${kpi(t('kpi_switches'), String(switches.length), '', toCheck ? t('kpi_some', { n: toCheck }) : t('kpi_all_ok'), 'var(--bc-green)')}
      ${kpi(t('kpi_check'), String(toCheck), '', toCheck ? t('kpi_check_note') : t('kpi_nothing'), 'var(--bc-yellow)')}
    </div>`;

    // Time axis on two lines, so labels never run into each other: the hour,
    // with the weekday below each midnight (the weekday and day of the month
    // over 7 days). On narrow cards every other tick is hidden (`.minor`).
    const step = { 24: 3, 48: 6, 168: 24 }[this._hours] || 6;
    const locale = hass.locale?.language || hass.language || 'en';
    const weekday = new Intl.DateTimeFormat(locale, { weekday: 'short' });
    const dayName = (date) => weekday.format(date).replace('.', '');
    const ticksX = [];
    const first = new Date(start);
    first.setMinutes(0, 0, 0);
    first.setHours(Math.ceil((first.getHours() + (start > first.getTime() ? 1 : 0)) / step) * step);
    let tickIndex = 0;
    for (let time = first.getTime(); time < end; time += step * 3600000) {
      const date = new Date(time);
      const hour = date.getHours();
      const days = step >= 24;
      const top = days ? dayName(date) : `${String(hour).padStart(2, '0')}h`;
      const bottom = days ? String(date.getDate()) : (hour === 0 ? dayName(date) : '');
      const minor = days ? tickIndex % 2 === 1 : Math.round(hour / step) % 2 === 1;
      ticksX.push(`<span class="tick${minor ? ' minor' : ''}" style="left: ${leftOf(time)}">
        <span>${escapeHtml(top)}</span><span class="tick-day">${escapeHtml(bottom)}</span></span>`);
      tickIndex += 1;
    }
    const axisX = `<div class="axis-x two-lines" aria-hidden="true">${ticksX.join('')}</div>`;

    // Outdoor chart with the switch-over thresholds.
    const values = outdoor.map((p) => toNumber(p.s)).concat([lowAt(end), highAt(end)]);
    const yMin = Math.floor((Math.min(...values) - 2) / 5) * 5;
    const yMax = Math.max(yMin + 10, Math.ceil((Math.max(...values) + 2) / 5) * 5);
    const yOf = (value) => Math.min(100, Math.max(0, (1 - (value - yMin) / (yMax - yMin)) * 100));
    const line = (points, valueOf) => {
      let d = '';
      const initial = pointAt(points, start);
      if (initial && valueOf(initial) !== null) d += `M0 ${yOf(valueOf(initial)).toFixed(2)} `;
      for (const p of points) {
        if (p.t <= start || p.t > end) continue;
        const v = valueOf(p);
        if (v === null) continue;
        d += `${d ? 'L' : 'M'}${xOf(p.t).toFixed(1)} ${yOf(v).toFixed(2)} `;
      }
      const last = pointAt(points, end);
      if (d && last && valueOf(last) !== null) d += `L1000 ${yOf(valueOf(last)).toFixed(2)}`;
      return d;
    };
    const stepLine = (points, fallback) => {
      const spans = combinedSpans(start, end, [points], ([p]) => (p ? toNumber(p.s) : null) ?? fallback);
      return spans.map((s, i) => `${i ? 'L' : 'M'}${xOf(s.from).toFixed(1)} ${yOf(s.value).toFixed(2)} L${xOf(s.to).toFixed(1)} ${yOf(s.value).toFixed(2)}`).join(' ');
    };
    const outdoorPath = line(outdoor, (p) => toNumber(p.s));
    let extremes = '';
    if (outdoor.length) {
      const inRange = outdoor.filter((p) => p.t >= start && p.t <= end);
      if (inRange.length > 1) {
        const lowPoint = inRange.reduce((a, p) => (toNumber(p.s) < toNumber(a.s) ? p : a));
        const highPoint = inRange.reduce((a, p) => (toNumber(p.s) > toNumber(a.s) ? p : a));
        const mark = (p, key, dy) => `
          <span class="pt" style="left: ${leftOf(p.t)}; top: ${pct(yOf(toNumber(p.s)))}; background: var(--primary-text-color)"></span>
          <span class="pt-label" style="left: ${leftOf(p.t)}; top: ${pct(yOf(toNumber(p.s)))}; transform: translate(-50%, ${dy})">${escapeHtml(t(key, { value: temp(toNumber(p.s), 1) }))}</span>`;
        extremes = mark(lowPoint, 'min', '8px') + mark(highPoint, 'max', '-28px');
      }
    }
    const low = lowAt(end);
    const high = highAt(end);
    const outdoorChart = `
      <div class="block">
        <div class="block-head">
          <h3 class="block-title">${escapeHtml(t('outdoor_title'))}</h3>
          <div class="legend">
            <span><span class="key-line" style="background: var(--primary-text-color)"></span>${escapeHtml(t('outdoor'))}</span>
            <span><span class="key-line" style="background: var(--bc-hp)"></span>${escapeHtml(t('threshold_hp', { value: temp(high) }))}</span>
            <span><span class="key-line" style="background: var(--bc-boiler)"></span>${escapeHtml(t('threshold_boiler', { value: temp(low) }))}</span>
          </div>
        </div>
        ${timeChart({
          height: 190,
          ticks: niceTicks(yMin, yMax, 5).map((v) => ({ value: v, label: temp(v) })),
          yOf,
          band: `<span class="band" style="top: ${pct(yOf(high))}; height: ${pct(yOf(low) - yOf(high))}"></span>`,
          paths: svgPath(stepLine(highs, high), 'var(--bc-hp)') + svgPath(stepLine(lows, low), 'var(--bc-boiler)') + (outdoorPath ? svgPath(outdoorPath, 'var(--primary-text-color)') : ''),
          overlays: extremes,
          label: t('outdoor_title'),
        })}
        ${this._strip(t('source'), sources, (value) => ({
          pac: ['var(--bc-hp)', t('src_pac')], boiler: ['var(--bc-boiler)', t('src_boiler')],
          cool: ['var(--bc-teal)', t('src_cool')], off: ['var(--bc-surface)', t('src_off')],
        }[value]), leftOf, span)}
        ${presence.length ? this._strip(t('mode'), presence, (value, index) => [
          `color-mix(in srgb, var(--primary-text-color) ${index % 2 ? 14 : 8}%, transparent)`, value || '',
        ], leftOf, span) : ''}
        ${axisX}
      </div>`;

    // One small chart per room: temperature, target, and when it heats.
    const multiples = entityItems(config.rooms).map((item) => {
      const points = rooms[item.entity] || [];
      const name = item.name || this._hass.states[item.entity]?.attributes?.friendly_name || item.entity;
      const currentOf = (p) => toNumber(p.a?.current_temperature);
      const targetOf = (p) => toNumber(p.a?.temperature);
      const temps = points.map(currentOf).concat(points.map(targetOf)).filter((v) => v !== null);
      if (!temps.length) {
        return `<div class="multiple"><div class="multiple-head"><span class="name">${escapeHtml(name)}</span></div>${ui.setup(t('no_data'))}</div>`;
      }
      const rMin = Math.floor(Math.min(...temps)) - 1;
      const rMax = Math.max(rMin + 4, Math.ceil(Math.max(...temps)) + 1);
      const ry = (value) => (1 - (value - rMin) / (rMax - rMin)) * 100;
      // A line through the spans where `valueOf` gives a value, broken where it gives none.
      const path = (valueOf, stepped) => {
        let previous = null;
        return combinedSpans(start, end, [points], ([p]) => (p ? valueOf(p) : null)).filter((s) => s.value !== null).map((s) => {
          const move = !previous || previous.to !== s.from ? 'M' : 'L';
          previous = s;
          const from = `${move}${xOf(s.from).toFixed(1)} ${ry(s.value).toFixed(2)}`;
          return stepped ? `${from} L${xOf(s.to).toFixed(1)} ${ry(s.value).toFixed(2)}` : from;
        }).join(' ');
      };
      const isOff = (p) => p?.s === 'off';
      const isOn = (p) => Boolean(p) && !isOff(p) && isUsable({ state: p.s });
      const shade = (s, background, extra = '') => `<span class="shade${extra}" style="left: ${leftOf(s.from)};
        width: ${pct(((s.to - s.from) / span) * 100)}${background ? `; background: ${background}` : ''}"></span>`;
      const timeWhere = (test) => combinedSpans(start, end, [points], ([p]) => test(p))
        .reduce((total, s) => total + (s.value ? s.to - s.from : 0), 0);

      // When the room heats. hvac_action is the natural signal (or Versatile
      // Thermostat's is_device_active, when it is recorded), but some
      // thermostats driving a heat pump through its own climate entity report
      // "idle" nearly all the time. When the reported heating covers well under
      // the time the room asked for heat, that demand is shown instead: the
      // thermostat heating while the room is below its target.
      const asksForHeat = (p) => Boolean(p) && ['heat', 'heat_cool', 'auto'].includes(p.s)
        && currentOf(p) !== null && targetOf(p) !== null && currentOf(p) < targetOf(p);
      const reportsHeating = (p) => p?.a?.hvac_action === 'heating' || p?.a?.specific_states?.is_device_active === true;
      const demand = timeWhere(asksForHeat);
      const heats = demand > 0 && timeWhere(reportsHeating) < demand * 0.25 ? asksForHeat : reportsHeating;
      const heatingColour = item.kind === 'boiler' ? 'var(--bc-boiler)' : 'var(--bc-hp)';
      const heating = mergeShortSpans(combinedSpans(start, end, [points], ([p]) => (heats(p) ? 'on' : 'off')), 120000)
        .filter((s) => s.value === 'on')
        .map((s) => shade(s, `color-mix(in srgb, ${heatingColour} 30%, transparent)`))
        .join('');
      const offShades = combinedSpans(start, end, [points], ([p]) => isOff(p))
        .filter((s) => s.value)
        .map((s) => shade(s, '', ' off'))
        .join('');

      // Verdict: how far the room stays below its target while the thermostat
      // is on. Being warmer than the target (sun, mild days) is not a fault.
      // Long stops are mentioned, with the hours spent at least 0.5° below the
      // target meanwhile (a room left cold while another source heats the home).
      const known = (p) => Boolean(p) && currentOf(p) !== null && targetOf(p) !== null;
      let gapTotal = 0;
      let onTime = 0;
      for (const s of combinedSpans(start, end, [points], ([p]) => (isOn(p) && known(p) ? Math.max(0, targetOf(p) - currentOf(p)) : null))) {
        if (s.value === null) continue;
        gapTotal += s.value * (s.to - s.from);
        onTime += s.to - s.from;
      }
      const gap = onTime ? gapTotal / onTime : null;
      const offTime = timeWhere((p) => isOff(p) && known(p));
      const coldTime = timeWhere((p) => isOff(p) && known(p) && targetOf(p) - currentOf(p) >= 0.5);
      let verdict = t('verdict_off');
      let flagged = false;
      if (gap !== null) {
        verdict = gap > 0.5 ? t('verdict_gap', { value: temp(gap, 1) }) : t('verdict_ok');
        flagged = gap > 0.5;
        if (offTime >= 3600000 && offTime >= 0.1 * (onTime + offTime)) {
          const hours = formatNumber(hass, offTime / 3600000, 0);
          const cold = coldTime >= 2 * 3600000 && coldTime >= 0.05 * span;
          verdict += ` · ${cold
            ? t('verdict_off_gap', { hours, cold: formatNumber(hass, coldTime / 3600000, 0) })
            : t('verdict_off_time', { hours })}`;
          if (cold) flagged = true;
        }
      }
      return `
        <div class="multiple${flagged ? ' flag' : ''}">
          <div class="multiple-head">
            <button type="button" class="name" data-entity="${escapeHtml(item.entity)}">${escapeHtml(name)}</button>
            <span class="state" style="color: ${flagged ? 'var(--bc-yellow)' : 'var(--secondary-text-color)'}">${escapeHtml(verdict)}</span>
          </div>
          ${timeChart({
            height: 120,
            ticks: niceTicks(rMin, rMax, 2).map((v) => ({ value: v, label: formatNumber(hass, v, 0) })),
            yOf: ry,
            shades: offShades + heating,
            paths: svgPath(path((p) => (isOff(p) ? targetOf(p) : null), true), 'color-mix(in srgb, var(--primary-text-color) 30%, transparent)', 1.5, true)
              + svgPath(path((p) => (isOff(p) ? null : targetOf(p)), true), 'color-mix(in srgb, var(--primary-text-color) 60%, transparent)', 1.5)
              + svgPath(path(currentOf, false), 'var(--bc-teal)'),
            label: `${name} : ${verdict}`,
          })}
        </div>`;
    }).join('');
    const roomsBlock = entityItems(config.rooms).length ? `
      <div class="block">
        <div class="block-head">
          <h3 class="block-title">${escapeHtml(t('rooms_title'))}</h3>
          <div class="legend">
            <span><span class="key-line" style="background: var(--bc-teal)"></span>${escapeHtml(t('legend_room'))}</span>
            <span><span class="key-line" style="background: color-mix(in srgb, var(--primary-text-color) 60%, transparent)"></span>${escapeHtml(t('legend_target'))}</span>
            <span><span class="key-box" style="background: color-mix(in srgb, var(--bc-hp) 30%, transparent)"></span>${escapeHtml(t('legend_hp'))}</span>
            <span><span class="key-box off"></span>${escapeHtml(t('legend_off'))}</span>
          </div>
        </div>
        <div class="multiples">${multiples}</div>
      </div>` : '';

    // The log.
    const when = new Intl.DateTimeFormat(locale, { weekday: 'short', hour: '2-digit', minute: '2-digit' });
    const kindColour = { pac: 'var(--bc-hp)', boiler: 'var(--bc-boiler)', cool: 'var(--bc-teal)', off: 'var(--secondary-text-color)', mode: 'var(--bc-steel)' };
    const icons = { ok: 'mdi:check', check: 'mdi:alert', info: 'mdi:information-outline' };
    const max = toNumber(config.max_events) || 10;
    const rows = entries.slice(0, max).map((e) => `
      <tr>
        <td style="white-space: nowrap; color: var(--secondary-text-color)">${escapeHtml(when.format(new Date(e.time)))}</td>
        <td><span class="kind" style="background: ${kindColour[e.kind]}"></span>${escapeHtml(e.what)}</td>
        <td style="color: var(--secondary-text-color)">${escapeHtml(e.why)}</td>
        <td><span class="verdict ${e.status}"><ha-icon icon="${icons[e.status]}"></ha-icon>${escapeHtml(t(e.status))}</span></td>
      </tr>`).join('');
    const logBlock = `
      <div class="block">
        <div class="block-head"><h3 class="block-title">${escapeHtml(t('log_title'))}</h3></div>
        ${rows ? `<div class="table-wrap"><table class="data">
          <thead><tr><th scope="col">${escapeHtml(t('col_when'))}</th><th scope="col">${escapeHtml(t('col_what'))}</th>
            <th scope="col">${escapeHtml(t('col_why'))}</th><th scope="col">${escapeHtml(t('col_check'))}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>` : ui.setup(t('empty'))}
      </div>`;

    return kpis + outdoorChart + roomsBlock + logBlock;
  }

  // A coloured band of spans along the time axis (heat source, presence mode).
  _strip(label, spans, style, leftOf, span) {
    const segments = spans.map((s, index) => {
      const [background, text] = style(s.value, index) || ['transparent', ''];
      const width = ((s.to - s.from) / span) * 100;
      const dark = background.startsWith('var(--bc-') && background !== 'var(--bc-surface)';
      return `<span class="strip-seg" style="left: ${leftOf(s.from)}; width: ${pct(width)}; background: ${background};
        color: ${dark ? 'var(--bc-on-accent)' : 'var(--primary-text-color)'}" title="${escapeHtml(text)}">${width > 7 ? escapeHtml(text) : ''}</span>`;
    }).join('');
    return `<div class="strip-row"><span class="strip-label">${escapeHtml(label)}</span><div class="strip-bar">${segments}</div></div>`;
  }
}

/* ------------------------------------------------------------------------ */
/* 4g. Insulation card                                                      */
/* ------------------------------------------------------------------------ */

class BastideInsulationCard extends BastideCard {
  static get styles() {
    return CHART_STYLES;
  }

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 16;
  }

  edgeAccent() {
    return 'pink';
  }

  watchedEntities() {
    return [];
  }

  set hass(hass) {
    super.hass = hass;
    this._maybeFetch();
  }

  setConfig(config) {
    super.setConfig(config);
    this._fetchedAt = 0;
    this._maybeFetch();
  }

  _rooms() {
    return (Array.isArray(this._config.rooms) ? this._config.rooms : []).filter((room) => room && room.name);
  }

  _maybeFetch() {
    if (!this._hass || !this._config || this._fetching) return;
    if (Date.now() - (this._fetchedAt || 0) < 60 * 60 * 1000) return;
    this._fetch();
  }

  async _fetch() {
    this._fetching = true;
    const config = this._config;
    const hass = this._hass;
    const rooms = this._rooms();
    const now = new Date();
    try {
      const daily = await fetchStatistics(hass, [
        config.outdoor_entity, config.boiler_hours_entity, ...rooms.map((r) => r.heating_energy),
      ], new Date(now.getTime() - 365 * 86400000), now, 'day');
      const nights = await fetchStatistics(hass, [
        config.outdoor_entity, config.boiler_hours_entity,
        ...rooms.map((r) => r.temperature), ...rooms.map((r) => r.heating_energy),
      ], new Date(now.getTime() - 30 * 86400000), now, 'hour');
      // Last summer: this year once June has started, otherwise the year before.
      const year = now.getMonth() >= 5 ? now.getFullYear() : now.getFullYear() - 1;
      const summerStart = new Date(year, 4, 1);
      const summerEnd = new Date(Math.min(new Date(year, 9, 1).getTime(), now.getTime()));
      const summer = await fetchStatistics(hass, [
        config.summer_outdoor_entity || config.outdoor_entity,
        ...rooms.map((r) => r.summer_temperature || r.temperature), ...rooms.map((r) => r.cooling_energy),
      ], summerStart, summerEnd, 'hour');
      this._data = { daily, nights, summer, summerStart: summerStart.getTime() };
      this._error = false;
    } catch (err) {
      this._error = true;
    }
    this._fetchedAt = Date.now();
    this._fetching = false;
    this._renderKey = '';
    this._render();
  }

  renderContent() {
    const config = this._config;
    const t = (key, vars) => this.t(`insulation.${key}`, vars);
    const header = ui.header({ icon: 'mdi:home-thermometer', title: config.title || t('title'), accent: 'pink' });
    if (!this._rooms().length || !config.outdoor_entity) return header + ui.setup(t('setup'));
    if (this._error) return header + ui.setup(t('error'));
    if (!this._data) return header + ui.setup(t('loading'));
    return `${header}
      <p class="intro">${escapeHtml(t('intro'))}</p>
      <div class="columns">
        <div class="block accent-hp">
          <h3 class="season-title"><ha-icon icon="mdi:snowflake"></ha-icon>${escapeHtml(t('winter'))}</h3>
          ${this._signature()}
          ${this._timeConstants()}
        </div>
        <div class="block accent-boiler">
          <h3 class="season-title"><ha-icon icon="mdi:white-balance-sunny"></ha-icon>${escapeHtml(t('summer'))}</h3>
          ${this._hotDay()}
          ${this._overheating()}
        </div>
      </div>
      ${this._methods()}`;
  }

  // Energy signature: heat delivered per day against the mean outdoor temperature.
  _signature() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`insulation.${key}`, vars);
    const unit = hass.config?.unit_system?.temperature || '°C';
    const daily = this._data.daily;
    const scop = toNumber(config.heat_pump_scop) || 4.1;
    const boilerKw = toNumber(config.boiler_power_kw);
    const byDay = new Map();
    for (const row of daily[config.outdoor_entity] || []) byDay.set(row.start, { outdoor: row.mean, heat: 0, boilerHours: 0 });
    for (const room of this._rooms()) {
      for (const row of daily[room.heating_energy] || []) {
        if (byDay.has(row.start) && row.change > 0) byDay.get(row.start).heat += row.change * scop;
      }
    }
    for (const row of daily[config.boiler_hours_entity] || []) {
      if (byDay.has(row.start) && row.change > 0) byDay.get(row.start).boilerHours += row.change;
    }
    const points = [];
    let excluded = 0;
    for (const day of byDay.values()) {
      if (day.outdoor === null) continue;
      const boilerDay = day.boilerHours > 0.25;
      if (boilerDay && !boilerKw) {
        excluded += 1;
        continue;
      }
      const heat = day.heat + (boilerDay ? day.boilerHours * boilerKw : 0);
      if (heat < 0.5) continue;
      points.push({ x: day.outdoor, y: heat, boiler: boilerDay });
    }
    const sub = t('signature_sub', { scop: formatNumber(hass, scop, 1) })
      + (boilerKw ? t('signature_boiler', { kw: formatNumber(hass, boilerKw, 0) }) : (excluded ? t('signature_noboiler', { n: excluded }) : ''));
    const head = `
      <div class="block-head">
        <div><h4 class="block-title">${escapeHtml(t('signature'))}</h4><p class="panel-sub">${escapeHtml(sub)}</p></div>
        <div class="legend">
          <span><span class="key-dot" style="background: var(--bc-hp)"></span>${escapeHtml(t('legend_hp_day'))}</span>
          <span><span class="key-dot" style="background: var(--bc-boiler)"></span>${escapeHtml(t('legend_boiler_day'))}</span>
        </div>
      </div>`;
    if (points.length < 10) return `<div class="block">${head}${ui.setup(t('need_days', { n: points.length }))}</div>`;

    const fit = linearFit(points.map((p) => p.x), points.map((p) => p.y));
    const balance = fit.slope < 0 ? -fit.intercept / fit.slope : null;
    const xMin = Math.floor(Math.min(...points.map((p) => p.x)) / 5) * 5 - 2;
    const xMax = Math.max(xMin + 10, Math.ceil(Math.max(...points.map((p) => p.x), balance ?? -99) / 5) * 5 + 2);
    const yMax = Math.max(10, Math.ceil(Math.max(...points.map((p) => p.y)) / 10) * 10);
    const sx = (x) => ((x - xMin) / (xMax - xMin)) * 100;
    const sy = (y) => (1 - y / yMax) * 100;
    const dots = points.map((p) => `<span class="pt" style="left: ${pct(sx(p.x))}; top: ${pct(sy(p.y))};
      background: ${p.boiler ? 'var(--bc-boiler)' : 'var(--bc-hp)'}"></span>`).join('');
    let trend = '';
    let marker = '';
    let notes = '';
    if (balance !== null) {
      const yAtMin = fit.intercept + fit.slope * xMin;
      trend = svgPath(`M${(sx(xMin) * 10).toFixed(1)} ${sy(yAtMin).toFixed(2)} L${(sx(balance) * 10).toFixed(1)} ${sy(0).toFixed(2)}`,
        'color-mix(in srgb, var(--primary-text-color) 55%, transparent)');
      const wk = Math.round((-fit.slope * 1000 / 24) / 10) * 10;
      // The readings sit under the chart, never over it, so they cannot hide points.
      marker = `<span class="balance-mark" style="left: ${pct(sx(balance))}"></span>`;
      notes = `
        <ul class="chart-notes">
          <li><span class="note-key line"></span>${escapeHtml(t('slope', { kwh: formatNumber(hass, -fit.slope, 1), wk }))}</li>
          <li><span class="note-key ring"></span>${escapeHtml(t('balance', { value: formatTemperature(hass, balance, unit, 0) }))}</li>
        </ul>`;
    }
    const xTicks = niceTicks(xMin, xMax, 5).map((x) => `<span style="left: ${pct(sx(x))}; transform: translateX(-50%)">${escapeHtml(formatTemperature(hass, x, unit, 0))}</span>`).join('');
    return `
      <div class="block">
        ${head}
        ${timeChart({
          height: 230,
          ticks: niceTicks(0, yMax, yMax > 40 ? 20 : 10).map((v) => ({ value: v, label: `${v} kWh` })),
          yOf: sy,
          paths: trend,
          overlays: dots + marker,
          label: t('signature'),
        })}
        <div class="axis-x" aria-hidden="true">${xTicks}</div>
        ${notes}
      </div>`;
  }

  // Time constant: how fast each room cools, at night with the heating off.
  _timeConstants() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`insulation.${key}`, vars);
    const nights = this._data.nights;
    const outdoor = new Map((nights[config.outdoor_entity] || []).map((r) => [r.start, r.mean]));
    const boiler = new Map((nights[config.boiler_hours_entity] || []).map((r) => [r.start, r.change]));
    const results = this._rooms().map((room) => {
      const inside = nights[room.temperature] || [];
      const heat = new Map((nights[room.heating_energy] || []).map((r) => [r.start, r.change]));
      const taus = [];
      let run = [];
      const close = () => {
        if (run.length >= 5) {
          const xs = run.map((r, i) => i);
          const ys = run.map((r) => Math.log(r.gap));
          const fit = linearFit(xs, ys);
          if (fit.slope < 0) {
            const tau = -1 / fit.slope;
            if (tau > 2 && tau < 400) taus.push(tau);
          }
        }
        run = [];
      };
      for (const row of inside) {
        const hour = new Date(row.start).getHours();
        const night = hour >= 21 || hour < 7;
        const out = outdoor.get(row.start);
        const quiet = (heat.get(row.start) ?? 0) <= 0.01 && (boiler.get(row.start) ?? 0) <= 0.01;
        const previous = run[run.length - 1];
        const continues = previous && row.start - previous.start === 3600000 && row.mean <= previous.temp + 0.3;
        if (night && quiet && row.mean !== null && out != null && row.mean - out > 3) {
          if (previous && !continues) close();
          run.push({ start: row.start, temp: row.mean, gap: row.mean - out });
        } else {
          close();
        }
      }
      close();
      return { name: room.name, tau: taus.length ? median(taus) : null, nights: taus.length };
    });
    const known = results.filter((r) => r.tau !== null);
    const head = `
      <div><h4 class="block-title">${escapeHtml(t('tau'))}</h4><p class="panel-sub">${escapeHtml(t('tau_sub'))}</p></div>`;
    if (!known.length) return `<div class="block">${head}${ui.setup(t('tau_none'))}</div>`;
    const maxTau = Math.max(...known.map((r) => r.tau));
    const worst = known.reduce((a, r) => (r.tau < a.tau ? r : a));
    const best = known.reduce((a, r) => (r.tau > a.tau ? r : a));
    const bars = results.map((r) => `
      <div class="bar-row">
        <span class="state" style="font-size: 13px; color: var(--primary-text-color)">${escapeHtml(r.name)}</span>
        <div class="bar-line">
          ${r.tau === null ? `<span class="state">${escapeHtml(t('tau_missing'))}</span>` : `
          <span class="bar" style="width: ${pct((r.tau / maxTau) * 80)}; background: ${known.length > 1 && r === worst ? 'var(--bc-pink)' : 'color-mix(in srgb, var(--primary-text-color) 30%, transparent)'}"></span>
          <span class="bar-value">${escapeHtml(formatNumber(hass, r.tau, 0))} h</span>
          <span class="state">${escapeHtml(t(r.nights < 3 ? 'tau_few' : 'tau_nights', { n: r.nights }))}</span>`}
        </div>
      </div>`).join('');
    const insight = known.length > 1 && best !== worst && worst.nights >= 2 && best.nights >= 2
      ? `<p class="note-box">${escapeHtml(t('tau_insight', { room: worst.name, best: best.name, ratio: formatNumber(hass, best.tau / worst.tau, 1) }))}</p>`
      : '';
    return `<div class="block">${head}<div class="bars">${bars}</div>${insight}</div>`;
  }

  _summerRows(id) {
    return this._data.summer[id] || [];
  }

  // The hottest day with the air conditioning off in the living room.
  _hotDay() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`insulation.${key}`, vars);
    const unit = hass.config?.unit_system?.temperature || '°C';
    const room = this._rooms().find((r) => r.kind === 'living') || this._rooms()[0];
    const head = (sub) => `
      <div class="block-head">
        <div><h4 class="block-title">${escapeHtml(t('hot_day'))}</h4>${sub ? `<p class="panel-sub">${escapeHtml(sub)}</p>` : ''}</div>
        <div class="legend">
          <span><span class="key-line" style="background: var(--primary-text-color)"></span>${escapeHtml(t('outdoor'))}</span>
          <span><span class="key-line" style="background: var(--bc-teal)"></span>${escapeHtml(room.name)}</span>
        </div>
      </div>`;
    const inside = new Map(this._summerRows(room.summer_temperature || room.temperature).map((r) => [r.start, r.mean]));
    const cooling = new Map(this._summerRows(room.cooling_energy).map((r) => [r.start, r.change]));
    const days = new Map();
    for (const row of this._summerRows(config.summer_outdoor_entity || config.outdoor_entity)) {
      if (row.mean === null || !inside.has(row.start)) continue;
      const date = new Date(row.start);
      const key = `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
      if (!days.has(key)) days.set(key, { date, hours: [], cooling: 0 });
      const day = days.get(key);
      day.hours.push({ hour: date.getHours(), out: row.mean, in: inside.get(row.start) });
      day.cooling += Math.max(0, cooling.get(row.start) ?? 0);
    }
    const candidates = [...days.values()].filter((d) => d.hours.length >= 22 && d.cooling <= 0.05);
    if (!candidates.length) return `<div class="block">${head('')}${ui.setup(t('no_hot_day'))}</div>`;
    const day = candidates.reduce((a, d) => (Math.max(...d.hours.map((h) => h.out)) > Math.max(...a.hours.map((h) => h.out)) ? d : a));
    const outs = day.hours.map((h) => h.out);
    const ins = day.hours.map((h) => h.in);
    const outPeak = day.hours.reduce((a, h) => (h.out > a.out ? h : a));
    const inPeak = day.hours.reduce((a, h) => (h.in > a.in ? h : a));
    const ratio = (Math.max(...ins) - Math.min(...ins)) / Math.max(0.1, Math.max(...outs) - Math.min(...outs));
    const lag = (inPeak.hour - outPeak.hour + 24) % 24;
    const yMin = Math.floor((Math.min(...outs, ...ins) - 2) / 5) * 5;
    const yMax = Math.ceil((Math.max(...outs, ...ins) + 2) / 5) * 5;
    const yOf = (v) => (1 - (v - yMin) / (yMax - yMin)) * 100;
    const xOf = (hour) => (hour / 23) * 1000;
    const path = (key) => day.hours.map((h, i) => `${i ? 'L' : 'M'}${xOf(h.hour).toFixed(1)} ${yOf(h[key]).toFixed(2)}`).join(' ');
    const dateText = new Intl.DateTimeFormat(hass.locale?.language || 'en', { day: 'numeric', month: 'long' }).format(day.date);
    const xTicks = [0, 6, 12, 18, 23].map((h) => `<span style="left: ${pct((h / 23) * 100)}; transform: translateX(${h === 0 ? '0' : (h === 23 ? '-100%' : '-50%')})">${String(h).padStart(2, '0')}h</span>`).join('');
    const stat = (label, value, note) => `
      <div class="kpi" style="--kpi: var(--bc-teal)">
        <span class="kpi-label">${escapeHtml(label)}</span>
        <span class="kpi-value">${escapeHtml(value)}</span>
        <span class="kpi-note">${escapeHtml(note)}</span>
      </div>`;
    return `
      <div class="block">
        ${head(t('hot_sub', { room: room.name, date: dateText }))}
        ${timeChart({
          height: 200,
          ticks: niceTicks(yMin, yMax, 5).map((v) => ({ value: v, label: formatTemperature(hass, v, unit, 0) })),
          yOf,
          paths: svgPath(path('out'), 'var(--primary-text-color)') + svgPath(path('in'), 'var(--bc-teal)'),
          label: t('hot_day'),
        })}
        <div class="axis-x" aria-hidden="true">${xTicks}</div>
        <div class="stats">
          ${stat(t('damping'), `×${formatNumber(hass, ratio, 2)}`, t('damping_note', { n: formatNumber(hass, 1 / Math.max(ratio, 0.01), 0) }))}
          ${stat(t('lag'), `${lag} h`, t('lag_note', { n: lag }))}
        </div>
      </div>`;
  }

  // Hours too hot last summer, air conditioning off.
  _overheating() {
    const hass = this._hass;
    const config = this._config;
    const t = (key, vars) => this.t(`insulation.${key}`, vars);
    const outdoorRows = this._summerRows(config.summer_outdoor_entity || config.outdoor_entity).filter((r) => r.mean !== null);
    const dateFormat = new Intl.DateTimeFormat(hass.locale?.language || 'en', { day: 'numeric', month: 'long', year: 'numeric' });
    // Running mean of the daily outdoor means (EN 16798-1, alpha 0.8).
    const dayMeans = new Map();
    for (const row of outdoorRows) {
      const d = new Date(row.start);
      const key = new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
      if (!dayMeans.has(key)) dayMeans.set(key, []);
      dayMeans.get(key).push(row.mean);
    }
    const running = new Map();
    let rm = null;
    let previousMean = null;
    for (const [key, list] of [...dayMeans.entries()].sort((a, b) => a[0] - b[0])) {
      const mean = list.reduce((a, b) => a + b, 0) / list.length;
      rm = rm === null ? mean : 0.2 * previousMean + 0.8 * rm;
      running.set(key, rm);
      previousMean = mean;
    }
    const rows = this._rooms().map((room) => {
      const inside = this._summerRows(room.summer_temperature || room.temperature);
      const cooling = new Map(this._summerRows(room.cooling_energy).map((r) => [r.start, r.change]));
      const living = room.kind === 'living';
      let hours = 0;
      let first = null;
      for (const row of inside) {
        if (row.mean === null || (cooling.get(row.start) ?? 0) > 0.01) continue;
        const d = new Date(row.start);
        const hour = d.getHours();
        if (living) {
          // The adaptive limit needs the outdoor running mean of that day.
          const rmDay = running.get(new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime());
          if (rmDay === undefined) continue;
          first = first ?? row.start;
          if (hour >= 9 && hour < 22 && row.mean > 0.33 * rmDay + 21.8) hours += 1;
        } else {
          first = first ?? row.start;
          if ((hour >= 22 || hour < 7) && row.mean > 26) hours += 1;
        }
      }
      if (first === null) {
        return `<tr><th scope="row">${escapeHtml(room.name)}</th><td colspan="4" style="color: var(--secondary-text-color)">${escapeHtml(t('no_summer'))}</td></tr>`;
      }
      const limit = living ? 60 : 32;
      const pass = hours <= limit;
      const since = t('since', { date: dateFormat.format(new Date(first)) });
      return `
        <tr>
          <th scope="row">${escapeHtml(room.name)}</th>
          <td style="color: var(--secondary-text-color)">${escapeHtml(t(living ? 'measure_living' : 'measure_bedroom'))}<br><small>${escapeHtml(since)}</small></td>
          <td class="num">${hours} h</td>
          <td style="color: var(--secondary-text-color)">${escapeHtml(t(living ? 'ref_living' : 'ref_bedroom'))}</td>
          <td><span class="verdict ${pass ? 'ok' : 'fail'}"><ha-icon icon="${pass ? 'mdi:check' : 'mdi:alert'}"></ha-icon>${escapeHtml(t(pass ? 'pass' : 'fail'))}</span></td>
        </tr>`;
    }).join('');
    return `
      <div class="block">
        <div><h4 class="block-title">${escapeHtml(t('overheating'))}</h4><p class="panel-sub">${escapeHtml(t('overheating_sub'))}</p></div>
        <div class="table-wrap"><table class="data">
          <thead><tr><th scope="col">${escapeHtml(t('col_room'))}</th><th scope="col">${escapeHtml(t('col_measure'))}</th>
            <th scope="col" style="text-align: right">${escapeHtml(t('col_value'))}</th><th scope="col">${escapeHtml(t('col_ref'))}</th>
            <th scope="col">${escapeHtml(t('col_verdict'))}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>
      </div>`;
  }

  _methods() {
    const t = (key) => this.t(`insulation.${key}`);
    const rows = ['signature', 'tau', 'damping', 'overheating'].map((key) => `
      <tr>
        <th scope="row">${escapeHtml(t(`m_${key}_name`))}</th>
        <td style="color: var(--secondary-text-color)">${escapeHtml(t(`m_${key}_what`))}</td>
        <td style="color: var(--secondary-text-color)">${escapeHtml(t(`m_${key}_source`))}</td>
        <td style="color: var(--secondary-text-color)">${escapeHtml(t(`m_${key}_limits`))}</td>
      </tr>`).join('');
    return `
      <div class="block accent-pink">
        <h3 class="season-title"><ha-icon icon="mdi:book-open-variant"></ha-icon>${escapeHtml(t('methods'))}</h3>
        <div class="table-wrap"><table class="data" style="min-width: 760px">
          <thead><tr><th scope="col">${escapeHtml(t('col_indicator'))}</th><th scope="col">${escapeHtml(t('col_how'))}</th>
            <th scope="col">${escapeHtml(t('col_source'))}</th><th scope="col">${escapeHtml(t('col_limits'))}</th></tr></thead>
          <tbody>${rows}</tbody></table></div>
        <p class="intro">${escapeHtml(t('methods_note'))}</p>
      </div>`;
  }
}

/* ------------------------------------------------------------------------ */
/* 4h. Camera card                                                          */
/* ------------------------------------------------------------------------ */

const CAMERA_STYLES = `
  .cam {
    position: relative;
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    overflow: hidden;
    background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    border: 2px solid var(--divider-color);
    box-sizing: border-box;
  }
  .cam img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .cam-offline {
    position: absolute;
    inset: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 6px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 32px;
  }
  .cam-label, .cam-rec {
    position: absolute;
    top: 10px;
    padding: 2px 10px;
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;
    background: color-mix(in srgb, var(--primary-background-color) 85%, transparent);
  }
  .cam-label { left: 10px; color: var(--primary-text-color); }
  .cam-rec {
    right: 10px;
    display: inline-flex;
    align-items: center;
    gap: 6px;
    color: var(--accent);
  }
  .rec-dot {
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: var(--accent);
  }
  ha-card.hud .cam-label, ha-card.hud .cam-rec { font-family: var(--ha-font-family-heading, inherit); }

  /* Compact: the image alone, as tall as its place in the dashboard. */
  ha-card.compact .cam {
    flex: 1 1 auto;
    min-height: 0;
    border-width: 3px 0 0;
    border-color: var(--accent);
  }
  ha-card.compact .cam img { position: absolute; inset: 0; }
`;

// What a list or a tile needs to know about one of its entities.
function describeEntity(hass, item) {
  const stateObj = hass.states[item.entity];
  const domain = item.entity.split('.')[0];
  const usable = isUsable(stateObj);
  return {
    stateObj,
    usable,
    canToggle: usable && TOGGLE_DOMAINS.includes(domain),
    name: item.name || stateObj?.attributes?.friendly_name || item.entity,
    icon: item.icon || stateObj?.attributes?.icon || DOMAIN_ICONS[domain] || 'mdi:circle-outline',
  };
}

function entityRowsHtml(card, items, accent) {
  const hass = card._hass;
  return items.map((item) => {
    const { stateObj, usable, canToggle, name, icon } = describeEntity(hass, item);
    if (!stateObj) return ui.toggleRow({ entityId: item.entity, icon, name, state: card.t('entities.missing'), accent });
    const on = stateObj.state === 'on';
    return ui.toggleRow({
      entityId: item.entity,
      icon,
      name,
      state: item.secondary || (canToggle ? formatState(hass, stateObj) : ''),
      value: canToggle ? '' : (usable ? formatState(hass, stateObj) : card.t('entities.unavailable')),
      accent,
      active: canToggle ? on : !IDLE_STATES.includes(stateObj.state),
      toggle: canToggle ? { on, label: card.t('entities.toggle', { name }) } : null,
    });
  });
}

// How long the panel waits after an image before it asks for the next one.
const CAMERA_PAUSE_MS = 700;
const CAMERA_RETRY_MS = 5000;
const CAMERA_MOVES = ['up', 'left', 'right', 'down'];

const CAMERA_EXPANDED_STYLES = `
  .watch { grid-template-columns: minmax(0, 64.5%) minmax(0, 1fr); }
  .watch.alone { grid-template-columns: minmax(0, 1fr); }
  .watch .cam { height: 100%; aspect-ratio: auto; border: 0; cursor: default; }
  .watch .cam img { position: absolute; inset: 0; object-fit: contain; }
  .watch .cam-offline { font-size: 18px; --mdc-icon-size: 76px; }
  .watch-side {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 14px;
  }
  .moves {
    align-self: center;
    display: grid;
    grid-template-columns: repeat(3, 62px);
    grid-auto-rows: 46px;
    gap: 6px 10px;
  }
  ha-card.open .moves .step { width: 62px; height: 46px; --mdc-icon-size: 28px; }
  .move-up { grid-area: 1 / 2; }
  .move-left { grid-area: 2 / 1; }
  .move-right { grid-area: 2 / 3; }
  .move-down { grid-area: 3 / 2; }
  .open-head .cam-rec { position: static; padding: 0; background: none; font-size: 15px; }
  ha-card.hud .open-head .cam-rec { font-size: 18px; }
  .open-head .header { gap: 20px; }
  .expanded.narrow .watch .cam { height: auto; aspect-ratio: 16 / 9; }
`;

class BastideCameraCard extends BastideCard {
  static get styles() {
    return CAMERA_STYLES;
  }

  static get expandedStyles() {
    return CAMERA_EXPANDED_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { filter: { domain: 'camera' } } } },
        { name: 'title', selector: { text: {} } },
        { name: 'name', selector: { text: {} } },
        { name: 'entities', selector: { entity: { multiple: true } } },
        { name: 'compact', selector: { boolean: {} } },
        { name: 'expand', selector: { boolean: {} } },
        { name: 'expand_minutes', selector: { number: { min: 0, max: 120, step: 1, mode: 'box' } } },
        {
          type: 'grid',
          name: '',
          schema: CAMERA_MOVES.map((way) => ({
            name: `move_${way}`, selector: { entity: { filter: [{ domain: 'button' }, { domain: 'input_button' }, { domain: 'script' }, { domain: 'scene' }] } },
          })),
        },
        { name: 'night_vision_entity', selector: { entity: { filter: [{ domain: 'select' }, { domain: 'input_select' }] } } },
        { name: 'privacy_entity', selector: { entity: { filter: [{ domain: 'switch' }, { domain: 'input_boolean' }] } } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.camera.${schema.name}`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const camera = Object.keys(hass?.states || {}).find((id) => id.startsWith('camera.'));
    return camera ? { entity: camera } : {};
  }

  getCardSize() {
    return 6;
  }

  edgeAccent() {
    return accentName(this._config?.color, 'pink');
  }

  cardClasses() {
    return this._config.compact ? ['fit', 'plain', 'compact'] : [];
  }

  watchedEntities() {
    const config = this._config;
    return [config.entity, config.night_vision_entity, config.privacy_entity, ...entityList(config.entities)].filter(Boolean);
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._timer) {
      const seconds = toNumber(this._config?.refresh) || 10;
      this._timer = setInterval(() => {
        const img = this.shadowRoot.querySelector('.cam img');
        // Behind the open panel, nobody sees this one.
        if (img && this._src && expanded.card !== this) img.src = this._frameUrl();
      }, seconds * 1000);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
    this._timer = null;
  }

  _frameUrl() {
    return `${this._src}&t=${Date.now()}`;
  }

  // True when the camera's privacy mode hides the image.
  _hidden() {
    const id = this._config.privacy_entity;
    return Boolean(id) && this._hass.states[id]?.state === 'on';
  }

  expansion(entityId) {
    const { expand, entity } = this._config;
    return expand && entity && (!entityId || entityId === entity) ? { view: {} } : null;
  }

  expandsWhole() {
    return Boolean(this._config.expand && this._config.compact && this._config.entity);
  }

  _offlineHtml() {
    const hidden = this._hidden();
    return `<span class="cam-offline"><ha-icon icon="${hidden ? 'mdi:eye-off' : 'mdi:cctv-off'}"></ha-icon>${escapeHtml(this.t(hidden ? 'camera.hidden_image' : 'camera.offline'))}</span>`;
  }

  expandedContent() {
    const config = this._config;
    const hass = this._hass;
    const accent = this.edgeAccent();
    const stateObj = hass.states[config.entity];
    const name = config.name || config.title || stateObj?.attributes?.friendly_name || '';
    const hidden = this._hidden();
    const sign = `<span class="cam-rec accent-${this._src ? accent : 'neutral'}"><span class="rec-dot${this._src ? ' fx-blink' : ''}"></span>${escapeHtml(this.t(this._src ? 'camera.live' : hidden ? 'camera.hidden' : 'camera.offline'))}</span>`;
    const head = ui.header({ icon: 'mdi:cctv', title: name, accent, extra: sign });

    const moves = CAMERA_MOVES.map((way) => {
      const id = config[`move_${way}`];
      if (!id) return '';
      const domain = id.split('.')[0];
      const service = ['button', 'input_button'].includes(domain) ? `${domain}.press` : 'homeassistant.turn_on';
      return `<button type="button" class="step move-${way}" aria-label="${escapeHtml(this.t(`camera.${way}`))}" ${ui.action(service, { entity_id: id })}><ha-icon icon="mdi:arrow-${way}-bold"></ha-icon></button>`;
    }).join('');
    const night = config.night_vision_entity ? hass.states[config.night_vision_entity] : undefined;
    const options = isUsable(night) ? (night.attributes?.options || []).map((option) => {
      let text = lookup(hass, `camera.options.${option}`);
      try {
        text = text || hass.formatEntityState?.(night, option);
      } catch (err) {
        text = '';
      }
      return {
        text: text || option,
        active: night.state === option,
        action: ui.action(`${config.night_vision_entity.split('.')[0]}.select_option`, { entity_id: config.night_vision_entity, option }),
      };
    }) : [];
    const privacy = config.privacy_entity ? hass.states[config.privacy_entity] : undefined;
    const items = entityItems(config.entities);
    const side = [
      moves ? `<div class="options"><span class="options-label">${escapeHtml(this.t('camera.move'))}</span><div class="moves" role="group" aria-label="${escapeHtml(this.t('camera.move'))}">${moves}</div></div>` : '',
      options.length ? ui.options({ label: this.t('camera.night_vision'), items: options }) : '',
      isUsable(privacy) ? `<div class="options-row"><button type="button" class="seg${hidden ? ' active' : ''}" aria-pressed="${hidden}"
        ${ui.action('homeassistant.toggle', { entity_id: config.privacy_entity })}><span><ha-icon icon="mdi:eye-off"></ha-icon>${escapeHtml(this.t('camera.hide'))}</span></button></div>` : '',
      items.length ? ui.list(entityRowsHtml(this, items, accent)) : '',
    ].join('');
    const body = `
      <div class="open-body watch accent-${accent}${side ? '' : ' alone'}">
        <div class="cam">${this._src ? `<img data-keep="frame" alt="${escapeHtml(name)}">` : this._offlineHtml()}</div>
        ${side ? `<div class="watch-side">${side}</div>` : ''}
      </div>`;
    return { title: name, head, body, accent };
  }

  // In large, the next image is asked for as soon as the last one has come, at
  // most every CAMERA_PAUSE_MS.
  // Each one is loaded aside, then takes the place of the one on screen.
  async expandedDrawn(el) {
    const img = el.querySelector('img[data-keep]');
    const last = this.shadowRoot.querySelector('.cam img');
    if (img && !img.src && last) img.src = last.src;
    if (this._watching) return;
    this._watching = true;
    const wait = (ms) => new Promise((resolve) => { setTimeout(resolve, ms); });
    while (expanded.card === this && expanded.el === el) {
      if (this._src) {
        const asked = Date.now();
        const next = new Image();
        next.src = this._frameUrl();
        try {
          await next.decode();
          const shown = el.querySelector('img[data-keep]');
          if (shown) {
            next.alt = shown.alt;
            next.dataset.keep = shown.dataset.keep;
            shown.replaceWith(next);
          }
          await wait(Math.max(50, CAMERA_PAUSE_MS - (Date.now() - asked)));
        } catch (err) {
          await wait(CAMERA_RETRY_MS);
        }
      } else {
        await wait(CAMERA_PAUSE_MS);
      }
    }
    this._watching = false;
    if (expanded.card === this) this.expandedDrawn(expanded.el);
  }

  renderContent() {
    const config = this._config;
    const hass = this._hass;
    const accent = accentName(config.color, 'pink');
    const header = config.compact ? '' : ui.header({ icon: 'mdi:cctv', title: config.title || '', accent });
    const stateObj = config.entity ? hass.states[config.entity] : undefined;
    this._src = isUsable(stateObj) && !this._hidden() ? stateObj.attributes?.entity_picture : null;
    const label = config.name || stateObj?.attributes?.friendly_name || '';
    const frame = `
      <button type="button" class="cam accent-${accent}" ${config.entity ? `data-entity="${escapeHtml(config.entity)}"` : ''}>
        ${this._src
          ? `<img src="${escapeHtml(this._frameUrl())}" alt="${escapeHtml(label)}">`
          : this._offlineHtml()}
        ${label ? `<span class="cam-label">${escapeHtml(label)}</span>` : ''}
        ${this._src ? `<span class="cam-rec"><span class="rec-dot fx-blink"></span>${escapeHtml(this.t('camera.live'))}</span>` : ''}
      </button>`;
    const items = entityItems(config.entities);
    return header + frame + (items.length ? ui.list(entityRowsHtml(this, items, accent)) : '');
  }
}

/* ------------------------------------------------------------------------ */
/* 4i. Navigation card                                                      */
/* ------------------------------------------------------------------------ */

const NAV_STYLES = `
  .nav {
    display: flex;
    flex-wrap: wrap;
    gap: 4px;
    border-bottom: 1px solid var(--divider-color);
  }
  .nav-item {
    min-height: 44px;
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 0 16px;
    border-bottom: 3px solid transparent;
    margin-bottom: -1px;
    font-size: 14px;
    font-weight: 600;
    color: var(--secondary-text-color);
    transition: color 0.2s ease, border-color 0.2s ease;
    --mdc-icon-size: 20px;
  }
  .nav-item ha-icon { color: var(--accent); }
  .nav-item.active, .nav-item:hover {
    color: var(--primary-text-color);
    border-bottom-color: var(--accent);
  }
  ha-card.hud .nav-item {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 18px;
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
  }
  /* Buttons layout: the views as large buttons, on the right. */
  .nav.buttons {
    flex: 1;
    align-items: center;
    justify-content: flex-end;
    gap: 8px;
    padding: 0 6px;
    border-bottom: 0;
  }
  .nav.buttons .nav-item {
    min-height: 50px;
    margin: 0;
    box-sizing: border-box;
    border: 2px solid var(--divider-color);
    border-radius: 12px;
    color: var(--primary-text-color);
    --mdc-icon-size: 23px;
  }
  .nav.buttons .nav-item.active, .nav.buttons .nav-item:hover { border-color: var(--accent); }
  .nav.buttons .nav-item.active { background: var(--accent); color: var(--bc-on-accent); }
  .nav.buttons .nav-item.active ha-icon { color: var(--bc-on-accent); }
  ha-card.hud .nav.buttons .nav-item {
    border-radius: 0;
    transform: skewX(-12deg);
    letter-spacing: 0.06em;
  }
  ha-card.hud .nav.buttons .nav-item > * { transform: skewX(12deg); }
  ha-card.hud .nav.buttons .nav-item:active { filter: brightness(1.35); }

  /* On a phone, the bar can sit at the bottom of the screen. */
  @media (max-width: 600px) {
    ha-card.bottom {
      zoom: 1;
      position: fixed;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 5;
      background: var(--card-background-color, var(--ha-card-background));
      border-top: 2px solid var(--divider-color);
      padding-bottom: env(safe-area-inset-bottom);
    }
    ha-card.bottom .nav {
      display: grid;
      grid-template-columns: repeat(var(--items), minmax(0, 1fr));
      gap: 0;
      border-bottom: 0;
    }
    ha-card.bottom .nav-item {
      min-height: 60px;
      flex-direction: column;
      justify-content: center;
      gap: 2px;
      padding: 0 4px;
      font-size: 11px;
      border-bottom: 0;
      border-top: 3px solid transparent;
      margin: -2px 0 0;
    }
    ha-card.bottom .nav-item.active { border-top-color: var(--accent); }
    ha-card.hud.bottom .nav-item { font-size: 12px; }
  }
`;

class BastideNavCard extends BastideCard {
  static get styles() {
    return NAV_STYLES;
  }

  getCardSize() {
    return 1;
  }

  watchedEntities() {
    return [];
  }

  _buttons() {
    return this._config?.layout === 'buttons';
  }

  // Large buttons stay where they are, on phones too.
  _atBottom() {
    return this._config?.mobile === 'bottom' && !this._buttons();
  }

  cardClasses() {
    return ['plain', this._buttons() ? 'fit' : '', this._atBottom() ? 'bottom' : ''];
  }

  connectedCallback() {
    super.connectedCallback();
    // Lets other cards keep their own bottom panels above this bar.
    this._phone = window.matchMedia('(max-width: 600px)');
    this._onPhone = () => document.documentElement.style.setProperty(
      '--bastide-bottom-bar', this._phone.matches && this._atBottom() ? 'calc(64px + env(safe-area-inset-bottom, 0px))' : '0px');
    this._phone.addEventListener('change', this._onPhone);
    this._onPhone();
    if (!this._onLocation) {
      this._onLocation = () => {
        this._renderKey = '';
        this._render();
      };
      window.addEventListener('location-changed', this._onLocation);
      window.addEventListener('popstate', this._onLocation);
    }
  }

  disconnectedCallback() {
    this._phone?.removeEventListener('change', this._onPhone);
    document.documentElement.style.removeProperty('--bastide-bottom-bar');
    if (this._onLocation) {
      window.removeEventListener('location-changed', this._onLocation);
      window.removeEventListener('popstate', this._onLocation);
      this._onLocation = null;
    }
  }

  onLocal(action) {
    if (!action.startsWith('nav:')) return;
    const path = action.slice(4);
    if (path === window.location.pathname) return;
    window.history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  }

  renderContent() {
    const items = Array.isArray(this._config.items) ? this._config.items : [];
    const here = window.location.pathname;
    const links = items.map((item) => {
      const active = item.path === here;
      return `<button type="button" class="nav-item accent-${accentName(item.color)}${active ? ' active' : ''}"
        ${active ? 'aria-current="page"' : ''} data-local="nav:${escapeHtml(item.path || '')}">
        <ha-icon icon="${escapeHtml(item.icon || 'mdi:circle-outline')}"></ha-icon><span>${escapeHtml(item.label || '')}</span></button>`;
    }).join('');
    return `<nav class="nav${this._buttons() ? ' buttons' : ''}" style="--items: ${Math.max(1, items.length)}" aria-label="${escapeHtml(this.t('nav.aria'))}">${links}</nav>`;
  }
}

/* ------------------------------------------------------------------------ */
/* 4j. Media card                                                           */
/* ------------------------------------------------------------------------ */


const MEDIA_STYLES = `${VOLUME_STYLES}
  .player {
    display: flex;
    align-items: center;
    gap: 14px;
    min-width: 0;
    width: 100%;
  }
  .art {
    position: relative;
    width: 96px;
    height: 96px;
    flex-shrink: 0;
    overflow: hidden;
    border-radius: 10px;
    background: color-mix(in srgb, var(--accent) var(--bc-tint), transparent);
    color: var(--accent);
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 40px;
  }
  .art img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
  }
  .track {
    flex: 1;
    min-width: 0;
    display: flex;
    flex-direction: column;
    gap: 2px;
    text-align: left;
  }
  .track-title {
    font-size: 18px;
    line-height: 24px;
    font-weight: 500;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .track-line {
    font-size: 14px;
    line-height: 20px;
    color: var(--secondary-text-color);
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }
  .eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 3px;
    height: 16px;
    margin-top: 6px;
  }
  .eq span {
    width: 4px;
    height: 30%;
    background: var(--accent);
  }
  .eq.on span:nth-child(1) { height: 70%; }
  .eq.on span:nth-child(2) { height: 100%; }
  .eq.on span:nth-child(3) { height: 50%; }
  .eq.on span:nth-child(4) { height: 85%; }
  @keyframes bc-eq { 0%, 100% { transform: scaleY(0.35); } 50% { transform: scaleY(1); } }
  ha-card.fx .eq.on span { transform-origin: bottom; animation: bc-eq 0.9s ease-in-out infinite; }
  ha-card.fx .eq.on span:nth-child(2) { animation-delay: -0.3s; }
  ha-card.fx .eq.on span:nth-child(3) { animation-delay: -0.6s; }
  ha-card.fx .eq.on span:nth-child(4) { animation-delay: -0.15s; }
  .progress {
    display: flex;
    flex-direction: column;
    gap: 4px;
  }
  .bar {
    height: 6px;
    border-radius: 3px;
    overflow: hidden;
    background: var(--bc-surface);
  }
  .bar-fill {
    height: 100%;
    width: 0;
    background: var(--accent);
  }
  .times {
    display: flex;
    justify-content: space-between;
    font-size: 12px;
    line-height: 16px;
    color: var(--secondary-text-color);
    font-variant-numeric: tabular-nums;
  }
  .controls {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 10px;
  }
  .controls .step { --mdc-icon-size: 22px; }
  .controls .step.main {
    width: 64px;
    height: 48px;
    border-color: var(--accent);
    background: var(--accent);
    color: var(--bc-on-accent);
    --mdc-icon-size: 28px;
  }
  .browse {
    align-self: stretch;
    display: flex;
    align-items: center;
    justify-content: center;
    --mdc-icon-size: 18px;
  }
  .browse > span,
  ha-card.hud .browse > span {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }
  ha-card.hud .art { border-radius: 0; clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 0 100%); }
  ha-card.hud .track-title {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 22px;
    line-height: 26px;
    font-style: italic;
    font-weight: 800;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
  ha-card.hud .bar {
    border-radius: 0;
    transform: skewX(-12deg);
  }
  ha-card.hud .times {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 14px;
    font-style: italic;
    font-weight: 700;
  }
  ha-card.hud .controls .step.main { box-shadow: 0 0 14px -2px color-mix(in srgb, var(--accent) 70%, transparent); }

  /* Compact: what is playing, or the speakers and the shortcuts. */
  ha-card.compact .content {
    padding: 11px 14px;
    justify-content: space-between;
    gap: 6px;
  }
  ha-card.compact .player { gap: 12px; }
  ha-card.compact .art { width: 60px; height: 60px; --mdc-icon-size: 30px; }
  ha-card.compact .track { gap: 0; }
  ha-card.compact .track-title { font-size: 17px; line-height: 23px; }
  ha-card.hud.compact .track-title { font-size: 21px; }
  ha-card.compact .track-line { font-size: 13px; line-height: 17px; }
  .track-speaker {
    display: flex;
    align-items: center;
    gap: 5px;
    font-size: 13px;
    line-height: 18px;
    font-weight: 600;
    white-space: nowrap;
    overflow: hidden;
    color: var(--accent);
    --mdc-icon-size: 15px;
  }
  ha-card.hud .track-speaker {
    font-family: var(--ha-font-family-heading, inherit);
    font-weight: 700;
    letter-spacing: 0.05em;
    text-transform: uppercase;
  }
  ha-card.compact .bar { height: 5px; flex-shrink: 0; }
  ha-card.compact .controls { justify-content: space-between; padding: 0 5px; }
  ha-card.compact .controls .step {
    width: 46px;
    height: 43px;
    background: var(--bc-surface);
  }
  ha-card.compact .controls .step.main {
    width: 66px;
    height: 43px;
    background: var(--accent);
  }
  ha-card.compact .volume { padding: 0 4px; gap: 9px; }
  ha-card.compact .volume .step { width: 40px; height: 33px; background: var(--bc-surface); }
  ha-card.compact .cell { height: 22px; }
  .speakers { display: flex; gap: 8px; padding: 0 4px; }
  .speakers .seg {
    flex: 1 1 auto;
    min-width: 0;
    min-height: 38px;
    padding: 0 6px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--primary-text-color);
    --mdc-icon-size: 17px;
  }
  .speakers .seg > span,
  ha-card.hud .speakers .seg > span {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 6px;
    overflow: hidden;
    white-space: nowrap;
  }
  .speakers .seg ha-icon { flex-shrink: 0; }
  .speakers .seg.active { color: var(--bc-on-accent); }
  .speakers .seg.back { flex: 0 0 38px; }
  .shortcuts {
    flex: 1;
    min-height: 0;
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    grid-auto-rows: minmax(0, 1fr);
    gap: 9px;
  }
  .shortcut {
    min-width: 0;
    min-height: 44px;
    box-sizing: border-box;
    padding: 0 10px;
    display: flex;
    align-items: center;
    gap: 9px;
    border-radius: 10px;
    background: var(--bc-surface);
    font-size: 14px;
    line-height: 17px;
    font-weight: 600;
    --mdc-icon-size: 22px;
  }
  .shortcut ha-icon { flex-shrink: 0; color: var(--accent); }
  .shortcut:active { filter: brightness(1.35); }
  .shortcut.pending { background: var(--accent); color: var(--bc-on-accent); }
  .shortcut.pending ha-icon { color: inherit; }
  ha-card.hud .shortcut {
    border-radius: 0;
    clip-path: polygon(0 0, calc(100% - 10px) 0, 100% 10px, 100% 100%, 0 100%);
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }
`;

// A speaker with a screen can show a dashboard, sent by DashCast. Home
// Assistant then sees a paused track, but there is nothing to play.
function showsDashboard(stateObj) {
  const a = stateObj?.attributes || {};
  return /^dashcast$/i.test(a.app_name || a.app_id || '');
}

// Something to listen to: playing, or paused in the middle.
function hasTrack(stateObj) {
  return ['playing', 'paused', 'buffering'].includes(stateObj?.state) && !showsDashboard(stateObj);
}

// How long the compact card waits before it shows what is playing again.
const CHOOSING_MS = 20000;
const SELECTED_MS = 300000;

function formatDuration(seconds) {
  const total = Math.max(0, Math.floor(seconds || 0));
  const h = Math.floor(total / 3600);
  const m = Math.floor((total % 3600) / 60);
  const s = String(total % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${s}` : `${m}:${s}`;
}

// Where the track is now, in seconds: Home Assistant only sends the position
// when it changes, with the time it was read.
function mediaPosition(stateObj) {
  const a = stateObj?.attributes || {};
  const position = toNumber(a.media_position);
  if (position === null) return null;
  let now = position;
  if (stateObj.state === 'playing' && a.media_position_updated_at) {
    now += (Date.now() - Date.parse(a.media_position_updated_at)) / 1000;
  }
  const duration = toNumber(a.media_duration);
  return duration ? Math.min(Math.max(now, 0), duration) : Math.max(now, 0);
}

const MEDIA_EXPANDED_STYLES = `
  .music { grid-template-columns: minmax(0, 1fr) 236px; }
  .music.alone { grid-template-columns: minmax(0, 1fr); }
  .music-now {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 12px;
  }
  .music-track { display: flex; align-items: center; gap: 20px; }
  .music .art { width: 126px; height: 126px; --mdc-icon-size: 66px; }
  .music .track { gap: 3px; }
  ha-card.open .music .track-title { font-size: 30px; line-height: 38px; }
  .music .track-line { font-size: 20px; line-height: 26px; color: var(--primary-text-color); }
  .music .track-soft { min-height: 22px; font-size: 16px; line-height: 22px; color: var(--secondary-text-color); }
  .seek { display: block; width: 100%; padding: 8px 0; margin: -8px 0; }
  .music .bar { display: block; height: 9px; }
  .music .bar-fill { display: block; }
  .music .times { min-height: 17px; font-size: 14px; line-height: 17px; }
  .music .controls { justify-content: space-between; padding: 0 7px; gap: 10px; }
  .music .controls > div { display: flex; gap: 10px; }
  ha-card.open .music .controls .step { width: 78px; height: 62px; --mdc-icon-size: 34px; }
  ha-card.open .music .controls .step.main { width: 108px; background: var(--accent); --mdc-icon-size: 42px; }
  ha-card.open .music .controls .seg { width: 66px; min-height: 62px; padding: 0; --mdc-icon-size: 24px; }
  .music .controls [disabled] { opacity: 0.4; cursor: default; }
  .music-list {
    min-height: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 5px;
  }
  .music-list .shortcut { flex: 0 1 44px; min-height: 38px; padding: 0 13px; gap: 10px; }
  .open-head .header { gap: 20px; }
  .open-head .header > .title { flex: 0 1 auto; }
  .open-head .header > .segmented { gap: 8px; }
  ha-card.hud.open .header > .segmented { margin-left: 0; }
  ha-card.hud.open .header > .title {
    padding: 0 0 0 6px;
    font-size: 27px;
    line-height: 32px;
    color: var(--primary-text-color);
    background: none;
    transform: none;
  }
  ha-card.hud.open .header > .title > span { transform: none; }
  ha-card.open .music .track-title {
    display: -webkit-box;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2;
    white-space: normal;
    overflow-wrap: anywhere;
  }
  ha-card.hud.open .music .track-title { font-size: 34px; line-height: 38px; }
  .expanded.narrow .music .art { width: 84px; height: 84px; --mdc-icon-size: 44px; }
  .expanded.narrow .music-track { gap: 14px; }
  .expanded.narrow ha-card.open .music .track-title { font-size: 22px; line-height: 27px; }
  .expanded.narrow .music .track-line { font-size: 16px; line-height: 21px; }
  .expanded.narrow .music .controls, .expanded.narrow .music .controls > div { gap: 7px; }
  .expanded.narrow ha-card.open .music .controls .step { width: 58px; height: 52px; --mdc-icon-size: 28px; }
  .expanded.narrow ha-card.open .music .controls .step.main { width: 76px; --mdc-icon-size: 34px; }
  .expanded.narrow ha-card.open .music .controls .seg { width: 44px; min-height: 52px; }
  .expanded.narrow .music-list .shortcut { flex: 0 0 46px; }
  .expanded.narrow ha-card.open .volume .step { width: 42px; }
`;

class BastideMediaCard extends BastideCard {
  static get expandedStyles() {
    return MEDIA_EXPANDED_STYLES;
  }

  static get styles() {
    return MEDIA_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { filter: { domain: 'media_player' } } } },
        { name: 'players', selector: { entity: { multiple: true, filter: { domain: 'media_player' } } } },
        { name: 'title', selector: { text: {} } },
        {
          name: 'color',
          selector: {
            select: {
              mode: 'dropdown',
              options: ACCENTS.map((value) => ({ value, label: lookup(null, `editor.colors.${value}`) || value })),
            },
          },
        },
        { name: 'browse_path', selector: { text: {} } },
        { name: 'compact', selector: { boolean: {} } },
        { name: 'expand', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.media.${schema.name}`) : undefined),
      computeHelper: (schema) => (schema.name ? lookup(null, `editor.media.${schema.name}_help`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const player = Object.keys(hass?.states || {}).find((id) => id.startsWith('media_player.'));
    return player ? { entity: player } : {};
  }

  getCardSize() {
    return 5;
  }

  edgeAccent() {
    return accentName(this._config?.color, 'violet');
  }

  cardClasses() {
    return this._config.compact ? ['fit', 'compact', `accent-${this.edgeAccent()}`] : [];
  }

  // Speakers given as `media_player.x` or as `{ entity, name, icon }`. The main
  // one can be listed again in `players`, to give it a name.
  _speakers() {
    const speakers = new Map();
    for (const item of [...entityItems(this._config.entity), ...entityItems(this._config.players)]) {
      speakers.set(item.entity, { ...speakers.get(item.entity), ...item });
    }
    return [...speakers.values()];
  }

  _players() {
    return this._speakers().map((item) => item.entity);
  }

  _playerName(entityId) {
    return this._speakers().find((item) => item.entity === entityId)?.name
      || this._hass.states[entityId]?.attributes?.friendly_name || entityId;
  }

  _shortcuts() {
    const list = Array.isArray(this._config.shortcuts) ? this._config.shortcuts : [];
    return list.filter((item) => item && (item.media_id || item.path));
  }

  // The speaker chosen in the card, otherwise the one playing, otherwise the
  // main one. A compact card forgets the choice after a while if nothing plays
  // there: nobody reloads the page of a wall display.
  _current() {
    const players = this._players();
    const states = this._hass.states;
    const forgotten = this._config.compact && !hasTrack(states[this._selected])
      && Date.now() - this._selectedAt > SELECTED_MS;
    if (players.includes(this._selected) && !forgotten) return this._selected;
    return players.find((id) => states[id]?.state === 'playing' && !showsDashboard(states[id])) || players[0];
  }

  watchedEntities() {
    return this._players();
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._timer) this._timer = setInterval(() => this._tick(), 1000);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
    this._timer = null;
  }

  expansion() {
    return this._config.expand && this._players().length ? { view: {} } : null;
  }

  expandsWhole() {
    return Boolean(this._config.expand && this._players().length);
  }

  expandedContent() {
    const hass = this._hass;
    const accent = this.edgeAccent();
    const entityId = this._current();
    const stateObj = hass.states[entityId];
    const a = stateObj?.attributes || {};
    const speakers = this._speakers();
    const name = this._config.title || this.t('media.title');
    const tabs = speakers.length > 1
      ? `<div class="segmented" role="group" aria-label="${escapeHtml(this.t('media.players'))}">${speakers.map(({ entity, icon }) => `
          <button type="button" class="seg accent-${accent}${entity === entityId ? ' active' : ''}" aria-pressed="${entity === entityId}"
            data-local="player:${escapeHtml(entity)}"><span><ha-icon icon="${escapeHtml(icon || 'mdi:speaker')}"></ha-icon>${escapeHtml(this._playerName(entity))}</span></button>`).join('')}</div>`
      : '';
    const head = ui.header({ icon: 'mdi:music', title: name, accent, extra: tabs });
    const list = [
      ...this._shortcuts().map((item, index) => this._shortcutHtml(item, index)),
      this._browsePath() ? this._shortcutHtml({ icon: 'mdi:playlist-music', name: this.t('media.browse_all'), path: this._browsePath() }) : '',
    ].join('');

    const active = hasTrack(stateObj);
    const usable = isUsable(stateObj);
    let title = this.t('media.nothing');
    if (!usable) title = this.t(stateObj ? 'media.unavailable' : 'entities.missing');
    else if (active && a.media_title) title = a.media_title;
    const artist = active ? (a.media_artist || a.media_album_artist || '') : (usable && list ? this.t('media.pick') : '');
    const next = active ? this._nextTitle(entityId, a) : '';
    const soft = next ? this.t('media.up_next', { title: next }) : (active ? a.media_album_name || '' : '');
    const picture = active ? a.entity_picture : null;
    const features = toNumber(a.supported_features) || 0;
    const duration = toNumber(a.media_duration);
    const position = mediaPosition(stateObj);
    const timed = active && duration && position !== null;
    const bar = `<span class="bar"><span class="bar-fill" style="width: ${timed ? ((position / duration) * 100).toFixed(1) : (active ? 100 : 0)}%"></span></span>`;
    const progress = `
      <div class="progress">
        ${timed && features & MEDIA_FEATURES.SEEK
    ? `<button type="button" class="seek" data-local="seek" aria-label="${escapeHtml(this.t('media.seek'))}">${bar}</button>` : bar}
        <div class="times"><span class="time-now">${timed ? formatDuration(position) : (active ? escapeHtml(this.t('media.live')) : '')}</span><span>${timed ? formatDuration(duration) : ''}</span></div>
      </div>`;
    const body = `
      <div class="open-body music accent-${accent}${list ? '' : ' alone'}">
        <div class="music-now">
          <div class="music-track">
            <span class="art">${picture ? `<img src="${escapeHtml(picture)}" alt="">` : '<ha-icon icon="mdi:music-note"></ha-icon>'}</span>
            <div class="track">
              <span class="track-title">${escapeHtml(title)}</span>
              <span class="track-line">${escapeHtml(artist)}</span>
              <span class="track-line track-soft">${escapeHtml(soft)}</span>
            </div>
          </div>
          ${progress}
          ${this._expandedControls(entityId, stateObj, active)}
          ${usable ? volumeHtml(this, entityId, stateObj) : ''}
        </div>
        ${list ? `<div class="music-list">${list}</div>` : ''}
      </div>`;
    return { title: name, head, body, accent };
  }

  // Shuffle, previous, play, next, repeat: those the speaker knows, dimmed
  // while there is nothing to play.
  _expandedControls(entityId, stateObj, active) {
    const a = stateObj?.attributes || {};
    const features = toNumber(a.supported_features) || 0;
    const has = (name) => Boolean(features & MEDIA_FEATURES[name]);
    const act = (service, data) => (active ? ui.action(`media_player.${service}`, { entity_id: entityId, ...data }) : 'disabled');
    const step = (service, icon, label, main = false) => `
      <button type="button" class="step${main ? ' main' : ''}" aria-label="${escapeHtml(label)}" ${act(service)}><ha-icon icon="${icon}"></ha-icon></button>`;
    const option = (on, service, data, icon, label) => `
      <button type="button" class="seg${on ? ' active' : ''}" aria-pressed="${on}" aria-label="${escapeHtml(label)}" ${act(service, data)}><span><ha-icon icon="${icon}"></ha-icon></span></button>`;
    const playing = stateObj?.state === 'playing' && active;
    const repeat = a.repeat || 'off';
    const shuffled = Boolean(a.shuffle);
    const middle = [
      has('PREVIOUS') ? step('media_previous_track', 'mdi:skip-previous', this.t('media.previous')) : '',
      has('PAUSE') || has('PLAY') ? step('media_play_pause', playing ? 'mdi:pause' : 'mdi:play', this.t(playing ? 'media.pause' : 'media.play'), true) : '',
      has('NEXT') ? step('media_next_track', 'mdi:skip-next', this.t('media.next')) : '',
    ].join('');
    if (!middle) return '';
    return `
      <div class="controls">
        <div>${has('SHUFFLE') ? option(shuffled, 'shuffle_set', { shuffle: !shuffled }, 'mdi:shuffle-variant', this.t('media.shuffle')) : ''}</div>
        <div>${middle}</div>
        <div>${has('REPEAT')
    ? option(repeat !== 'off', 'repeat_set', { repeat: { off: 'all', all: 'one', one: 'off' }[repeat] || 'off' }, repeat === 'one' ? 'mdi:repeat-once' : 'mdi:repeat', this.t('media.repeat')) : ''}</div>
      </div>`;
  }

  // What comes next is only known to some speakers: Music Assistant tells it.
  _nextTitle(entityId, a) {
    const key = [entityId, a.media_content_id, a.media_title, a.shuffle, a.repeat].join('|');
    if (key !== this._nextKey) {
      this._nextKey = key;
      this._next = '';
      this._askNext(entityId, key);
    }
    return this._next;
  }

  async _askNext(entityId, key) {
    const hass = this._hass;
    if (hass.entities?.[entityId]?.platform !== 'music_assistant' || !hass.services?.music_assistant?.get_queue) return;
    try {
      const answer = await hass.callWS({
        type: 'call_service', domain: 'music_assistant', service: 'get_queue', target: { entity_id: entityId }, return_response: true,
      });
      const next = answer?.response?.[entityId]?.next_item;
      if (key !== this._nextKey) return;
      this._next = next?.media_item?.name || next?.name || '';
      if (this._next && expanded.card === this) expanded.update();
    } catch (err) {
      // The panel does without it.
    }
  }

  _shortcutHtml({ icon, name, media_id: id, path }, index) {
    const pending = index !== undefined && this._pending === index;
    return `
      <button type="button" class="shortcut accent-${this.edgeAccent()}${pending ? ' pending' : ''}" data-local="${escapeHtml(path ? `nav:${path}` : `play:${index}`)}">
        <ha-icon icon="${escapeHtml(icon || 'mdi:music')}"></ha-icon><span>${escapeHtml(name || id || path)}</span></button>`;
  }

  // Moves the progress bar every second without redrawing the card.
  _tick() {
    if (!this._hass || !this._config) return;
    if (this._choosing && Date.now() - this._choosing > CHOOSING_MS) {
      this._choosing = 0;
      this._render();
    }
    const stateObj = this._hass.states[this._current()];
    if (stateObj?.state !== 'playing') return;
    const position = mediaPosition(stateObj);
    const duration = toNumber(stateObj.attributes?.media_duration);
    if (!duration || position === null) return;
    for (const fill of this.shadowRoot.querySelectorAll('.bar-fill')) fill.style.width = `${(position / duration) * 100}%`;
    for (const now of this.shadowRoot.querySelectorAll('.time-now')) now.textContent = formatDuration(position);
  }

  onLocal(action, target, ev) {
    if (action === 'seek') {
      const entityId = this._current();
      const box = target.getBoundingClientRect();
      const share = Math.min(1, Math.max(0, (ev.clientX - box.left) / box.width));
      const duration = toNumber(this._hass.states[entityId]?.attributes?.media_duration);
      // From the keyboard, a click has no position on the bar.
      if (ev.detail && duration) this._hass.callService('media_player', 'media_seek', { entity_id: entityId, seek_position: Math.round(share * duration) });
      return;
    }
    if (action.startsWith('player:')) {
      this._selected = action.slice(7);
      this._selectedAt = Date.now();
      this._choosing = 0;
      this._render();
      return;
    }
    if (action === 'choose' || action === 'back') {
      this._choosing = action === 'choose' ? Date.now() : 0;
      this._render();
      return;
    }
    if (action.startsWith('play:')) {
      this._play(Number(action.slice(5)));
      return;
    }
    if (action.startsWith('nav:')) {
      const path = action.slice(4);
      if (!path.startsWith('/') || path === window.location.pathname) return;
      expanded.close();
      window.history.pushState(null, '', path);
      window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
    }
  }

  // Sends a shortcut to the current speaker. Its button stays lit until the
  // music starts, which can take a few seconds.
  _play(index) {
    const item = this._shortcuts()[index];
    if (!item) return;
    const entityId = this._current();
    this._hass.callService('media_player', 'play_media', {
      entity_id: entityId,
      media_content_id: String(item.media_id),
      media_content_type: item.media_type || 'music',
    });
    this._selected = entityId;
    this._selectedAt = Date.now();
    this._choosing = 0;
    this._pending = index;
    clearTimeout(this._pendingTimer);
    this._pendingTimer = setTimeout(() => {
      this._pending = null;
      this._render();
    }, CHOOSING_MS);
    this._render();
  }

  // What is playing: track, progress, buttons, volume.
  _compactPlayer(entityId, stateObj, player) {
    const a = stateObj.attributes || {};
    const duration = toNumber(a.media_duration);
    const position = mediaPosition(stateObj);
    const progress = duration && position !== null
      ? `<div class="bar"><div class="bar-fill" style="width: ${(position / duration) * 100}%"></div></div>` : '';
    const choice = this._players().length > 1 || this._shortcuts().length;
    const path = this._browsePath();
    const change = choice || path
      ? `<button type="button" class="step" aria-label="${escapeHtml(this.t(choice ? 'media.change' : 'media.browse'))}"
          data-local="${this._config.expand ? 'expand' : choice ? 'choose' : `nav:${escapeHtml(path)}`}"><ha-icon icon="mdi:playlist-music"></ha-icon></button>`
      : '';
    return player + progress + this._controls(entityId, stateObj, change) + volumeHtml(this, entityId, stateObj, Boolean(this._config.compact));
  }

  // Nothing playing, or another choice to make: speakers, then shortcuts.
  _compactChoice(entityId, stateObj, playing) {
    const accent = this.edgeAccent();
    const speakers = this._speakers();
    const items = this._shortcuts().map((item, index) => this._shortcutHtml(item, index));
    // A card that opens in large keeps its first shortcuts and shows the rest there.
    const shortcuts = this._config.expand ? items.slice(0, 3) : items;
    if (this._config.expand) {
      shortcuts.push(`<button type="button" class="shortcut accent-${accent}" data-local="expand"><ha-icon icon="mdi:playlist-music"></ha-icon><span>${escapeHtml(this.t('media.choose'))}</span></button>`);
    } else if (this._browsePath()) {
      shortcuts.push(this._shortcutHtml({ icon: 'mdi:playlist-music', name: this.t('media.choose'), path: this._browsePath() }));
    }
    const row = speakers.length > 1 || playing
      ? `<div class="speakers" role="group" aria-label="${escapeHtml(this.t('media.players'))}">
          ${speakers.map(({ entity, icon }) => `
            <button type="button" class="seg accent-${accent}${entity === entityId ? ' active' : ''}" aria-pressed="${entity === entityId}"
              data-local="player:${escapeHtml(entity)}"><span><ha-icon icon="${escapeHtml(icon || 'mdi:speaker')}"></ha-icon>${escapeHtml(this._playerName(entity))}</span></button>`).join('')}
          ${playing ? `<button type="button" class="seg back accent-${accent}" data-local="back" aria-label="${escapeHtml(this.t('media.back'))}"><span><ha-icon icon="mdi:arrow-left"></ha-icon></span></button>` : ''}
        </div>`
      : '';
    if (!isUsable(stateObj)) {
      return row + ui.status({ headline: this.t(stateObj ? 'media.unavailable' : 'entities.missing'), icon: 'mdi:speaker-off' });
    }
    return row + (shortcuts.length
      ? `<div class="shortcuts">${shortcuts.join('')}</div>`
      : ui.status({ headline: this.t('media.nothing'), icon: 'mdi:music-off' }));
  }

  _browsePath() {
    const path = this._config.browse_path;
    return typeof path === 'string' && path.startsWith('/') ? path : '';
  }

  _controls(entityId, stateObj, extra = '') {
    const features = toNumber(stateObj.attributes?.supported_features) || 0;
    const has = (bit) => (features & bit) === bit;
    const playing = stateObj.state === 'playing';
    const button = (service, icon, label, main = false) => `
      <button type="button" class="step${main ? ' main' : ''}" aria-label="${escapeHtml(label)}"
        ${ui.action(`media_player.${service}`, { entity_id: entityId })}><ha-icon icon="${icon}"></ha-icon></button>`;
    const buttons = [];
    if (has(MEDIA_FEATURES.PREVIOUS)) buttons.push(button('media_previous_track', 'mdi:skip-previous', this.t('media.previous')));
    if (has(MEDIA_FEATURES.PAUSE) || has(MEDIA_FEATURES.PLAY)) {
      buttons.push(button('media_play_pause', playing ? 'mdi:pause' : 'mdi:play', this.t(playing ? 'media.pause' : 'media.play'), true));
    }
    if (has(MEDIA_FEATURES.NEXT)) buttons.push(button('media_next_track', 'mdi:skip-next', this.t('media.next')));
    if (extra) buttons.push(extra);
    return buttons.length ? `<div class="controls">${buttons.join('')}</div>` : '';
  }

  renderContent() {
    const config = this._config;
    const hass = this._hass;
    const accent = accentName(config.color, 'violet');
    const players = this._players();
    const compact = Boolean(config.compact);
    if (!players.length) {
      return (compact ? '' : ui.header({ icon: 'mdi:music', title: config.title || '', accent })) + ui.setup(this.t('media.setup'));
    }

    const entityId = this._current();
    const stateObj = hass.states[entityId];
    const playerName = (id) => this._playerName(id);
    if (compact) {
      const playing = hasTrack(stateObj);
      if (playing) this._pending = null;
      if (!playing || this._choosing) return this._compactChoice(entityId, stateObj, playing);
    }
    const header = ui.header({
      icon: 'mdi:music',
      title: config.title || '',
      accent,
      chip: { entityId, text: playerName(entityId), label: playerName(entityId) },
    });
    const switcher = players.length > 1
      ? `<div class="segmented" role="group" aria-label="${escapeHtml(this.t('media.players'))}">${players.map((id) => `
          <button type="button" class="seg accent-${accent}${id === entityId ? ' active' : ''}" aria-pressed="${id === entityId}"
            data-local="player:${escapeHtml(id)}"><span>${escapeHtml(playerName(id))}</span></button>`).join('')}</div>`
      : '';
    const browse = this._browsePath()
      ? `<button type="button" class="seg browse accent-${accent}" data-local="nav:${escapeHtml(this._browsePath())}">
          <span><ha-icon icon="mdi:music-box-multiple"></ha-icon>${escapeHtml(this.t('media.browse'))}</span></button>`
      : '';

    if (!isUsable(stateObj)) {
      return header + switcher
        + ui.status({ headline: this.t(stateObj ? 'media.unavailable' : 'entities.missing'), accent: 'neutral', icon: 'mdi:speaker-off' })
        + browse;
    }

    const a = stateObj.attributes || {};
    const active = hasTrack(stateObj);
    const playing = active && stateObj.state === 'playing';
    const title = active && a.media_title ? a.media_title : this.t(stateObj.state === 'off' ? 'media.off' : 'media.nothing');
    const artist = active ? (a.media_artist || a.media_album_artist || '') : '';
    const album = active ? (a.media_album_name || '') : '';
    const lines = [artist, compact ? '' : album].filter(Boolean);
    if (active && stateObj.state === 'paused' && !compact) lines.push(this.t('media.paused'));
    const picture = active ? a.entity_picture : null;

    const player = `
      <button type="button" class="player accent-${accent}" data-entity="${escapeHtml(entityId)}">
        <span class="art">${picture
          ? `<img src="${escapeHtml(picture)}" alt="">`
          : '<ha-icon icon="mdi:music-note"></ha-icon>'}</span>
        <span class="track">
          <span class="track-title">${escapeHtml(title)}</span>
          ${lines.map((line) => `<span class="track-line">${escapeHtml(line)}</span>`).join('')}
          ${compact
            ? `<span class="track-speaker"><ha-icon icon="${escapeHtml(this._speakers().find((item) => item.entity === entityId)?.icon || 'mdi:speaker')}"></ha-icon><span>${escapeHtml(playerName(entityId))}${playing ? '' : ` · ${escapeHtml(this.t('media.paused'))}`}</span></span>`
            : `<span class="eq${playing ? ' on' : ''}" aria-hidden="true"><span></span><span></span><span></span><span></span></span>`}
        </span>
      </button>`;
    if (compact) return this._compactPlayer(entityId, stateObj, player);

    const duration = toNumber(a.media_duration);
    const position = mediaPosition(stateObj);
    const progress = active && duration && position !== null
      ? `<div class="progress accent-${accent}">
          <div class="bar"><div class="bar-fill" style="width: ${(position / duration) * 100}%"></div></div>
          <div class="times"><span class="time-now">${formatDuration(position)}</span><span>${formatDuration(duration)}</span></div>
        </div>`
      : '';

    const controls = stateObj.state === 'off' || showsDashboard(stateObj) ? '' : this._controls(entityId, stateObj);
    const volume = stateObj.state === 'off' ? '' : volumeHtml(this, entityId, stateObj, Boolean(this._config.compact));
    return header + switcher + player + progress
      + (controls ? `<div class="accent-${accent}">${controls}</div>` : '')
      + (volume ? `<div class="accent-${accent}">${volume}</div>` : '')
      + browse;
  }
}

/* ------------------------------------------------------------------------ */
/* 4k. Layers card                                                          */
/* ------------------------------------------------------------------------ */

// Binary sensor classes that mean trouble when they are on, or off.
const TROUBLE_WHEN_ON = ['problem', 'safety', 'battery', 'smoke', 'gas', 'carbon_monoxide', 'moisture', 'tamper'];
const TROUBLE_WHEN_OFF = ['connectivity', 'running'];
// These go unavailable when they are simply switched off or away.
const NEVER_TROUBLE = ['media_player', 'device_tracker', 'person', 'notify'];
// These live inside Home Assistant: having a state says nothing about a failure.
const SILENT_DOMAINS = ['input_boolean', 'input_select', 'input_number', 'input_text', 'input_datetime', 'input_button',
  'counter', 'timer', 'schedule', 'automation', 'script', 'scene', 'button', 'event'];
const LAMP_DOMAINS = ['light', 'switch', 'input_boolean', 'fan', 'climate', 'media_player'];
const VALUE_DOMAINS = ['sensor', 'climate', 'input_select', 'select', 'input_number', 'number'];
// Above this many links, a failure is drawn one path at a time.
const MAX_LINKS = 14;

const LAYERS_STYLES = `
  ha-card.layers-card { overflow: clip; }
  .layers-root { container: layers / inline-size; }
  .layers {
    --bg: var(--ha-card-background, var(--card-background-color, #fff));
    --bad: var(--error-color, #db4437);
    --low: var(--bc-yellow);
    --node: color-mix(in srgb, var(--primary-text-color) 8%, var(--bg));
    --quiet: color-mix(in srgb, var(--primary-text-color) 48%, var(--bg));
    display: grid;
    grid-template-columns: minmax(0, 1fr);
    gap: 16px;
  }
  .map { position: relative; min-width: 0; }
  .links {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: visible;
    pointer-events: none;
  }
  .links path { fill: none; stroke-width: 2; opacity: var(--o, 0.9); }
  .links path.soft { stroke-dasharray: 3 6; }
  .links.go path { opacity: 0; animation: bc-link 0.25s ease-out forwards; }
  @keyframes bc-link { to { opacity: var(--o, 0.9); } }
  .layer {
    display: grid;
    gap: 8px;
    padding: 14px 0 16px;
  }
  .layer + .layer { border-top: 1px solid var(--divider-color); }
  .layer-name {
    position: relative;
    margin: 0;
    font-size: 16px;
    line-height: 20px;
    font-weight: 600;
    color: var(--accent);
  }
  .layer-name small {
    margin-left: 8px;
    font-size: 13px;
    line-height: 17px;
    font-weight: 400;
    color: var(--secondary-text-color);
  }
  .groups { display: flex; flex-wrap: wrap; gap: 12px 22px; min-width: 0; }
  .group h4 {
    position: relative;
    width: fit-content;
    margin: 0 0 5px;
    padding-right: 6px;
    background: var(--bg);
    font-size: 13px;
    line-height: 16px;
    font-weight: 500;
    color: var(--secondary-text-color);
  }
  .nodes { display: flex; flex-wrap: wrap; gap: 6px; }
  .node {
    position: relative;
    box-sizing: border-box;
    display: inline-flex;
    align-items: center;
    gap: 7px;
    min-height: 36px;
    padding: 5px 11px;
    border: 1px solid transparent;
    border-radius: 8px;
    background: var(--node);
    font-size: 14px;
    line-height: 18px;
    font-weight: 500;
    white-space: nowrap;
    scroll-margin: 80px 0 calc(46vh + var(--bastide-bottom-bar, 0px));
    transition: background-color 0.2s, color 0.2s, border-color 0.2s;
    transition-delay: calc(var(--d, 0) * 70ms);
  }
  .node:hover { border-color: var(--accent); }
  .node .lamp { width: 8px; height: 8px; border-radius: 50%; border: 1.5px solid var(--quiet); box-sizing: border-box; }
  .node .lamp.on { border-color: var(--accent); background: var(--accent); }
  .node .val { color: var(--accent); font-variant-numeric: tabular-nums; }
  .node .up { color: var(--bc-green); --mdc-icon-size: 16px; display: inline-flex; }
  .node .mark { width: 7px; height: 7px; background: var(--bc-yellow); transform: rotate(45deg); }
  .focus .node:not(.on, .sel, .down, .low, .start) { background: color-mix(in srgb, var(--primary-text-color) 4%, var(--bg)); color: var(--quiet); }
  .focus .node:not(.on, .sel, .down, .low, .start) > :not(.txt) { opacity: 0.45; }
  .focus .node.use { border-color: var(--divider-color); color: var(--primary-text-color); }
  .node.blind { border: 1px dotted var(--quiet); background: none; }
  .node.on { background: var(--accent); color: var(--bc-on-accent); }
  .node.low { border: 1px dashed var(--low); color: var(--low); }
  .node.down { background: var(--bad); color: var(--bg); }
  .node.sel, .node.start { background: var(--primary-text-color); color: var(--bg); }
  .node.start { box-shadow: 0 0 0 3px var(--bg), 0 0 0 5px var(--bad); }
  .node:is(.on, .down, .sel, .start) :is(.val, .up) { color: inherit; }
  .node:is(.on, .down, .sel, .start) .lamp { border-color: currentColor; }
  .node:is(.on, .down, .sel, .start) .lamp.on { background: currentColor; }
  .node:is(.on, .down, .start, .sel) .mark { background: currentColor; }
  .traced .node:not(.trace) {
    background: color-mix(in srgb, var(--primary-text-color) 4%, var(--bg)) !important;
    border-color: transparent;
    color: var(--quiet);
  }

  .side { position: relative; min-width: 0; font-size: 14px; line-height: 20px; scrollbar-width: thin; }
  ha-card:is(.dark, .hud) .side { color-scheme: dark; }
  .side h3 {
    margin: 0 36px 8px 0;
    font-size: 20px;
    line-height: 26px;
    font-weight: 600;
    color: var(--accent, var(--primary-text-color));
    text-wrap: balance;
  }
  .side h4 { margin: 18px 0 4px; font-size: 15px; line-height: 20px; font-weight: 600; }
  .side h4.bad { color: var(--bad); }
  .side h4.warn { color: var(--low); }
  .side p { margin: 0 0 10px; }
  .side .soft-text, .side small { font-size: 13px; line-height: 18px; color: var(--secondary-text-color); }
  .side a { color: var(--primary-color); }
  .side .tip { padding: 10px 12px; background: var(--node); }
  .side .tip b { color: var(--low); font-weight: 600; }
  .side .tip.bad b { color: var(--bad); }
  .side ol { margin: 0 0 10px; padding-left: 20px; }
  .side li { margin: 0 0 4px; overflow-wrap: anywhere; }
  .close {
    position: absolute;
    top: -8px;
    right: -8px;
    width: 40px;
    height: 40px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: var(--secondary-text-color);
    --mdc-icon-size: 20px;
  }
  .close:hover { color: var(--primary-text-color); }
  .case { display: block; width: 100%; padding: 8px 0; }
  .case + .case, .part + .part { border-top: 1px solid var(--divider-color); }
  .case b { display: block; font-weight: 600; }
  .case small { display: block; }
  .case:hover b, .case[aria-pressed="true"] b { color: var(--case, var(--primary-color)); }
  .fact { display: flex; justify-content: space-between; gap: 12px; width: 100%; padding: 6px 0; }
  .fact + .fact { border-top: 1px solid var(--divider-color); }
  .fact span:first-child { color: var(--secondary-text-color); }
  .fact span:last-child { font-weight: 500; text-align: right; overflow-wrap: anywhere; }
  .fact.bad span:last-child { color: var(--bad); }
  .fact.warn span:last-child { color: var(--low); }
  button.fact:hover span { color: var(--primary-text-color); }
  .part { display: grid; grid-template-columns: 92px 1fr; gap: 12px; padding: 6px 0; }
  .part > b { font-weight: 500; color: var(--accent); }
  .go-to { text-decoration: underline; text-decoration-color: var(--divider-color); text-underline-offset: 3px; }
  .go-to:hover { text-decoration-color: currentColor; }
  .act {
    min-height: 40px;
    margin-top: 14px;
    padding: 0 16px;
    border-radius: 999px;
    background: var(--node);
    font-weight: 600;
  }
  .act.alert { background: var(--bad); color: var(--bg); }
  .act:hover { filter: brightness(1.12); }

  /* Narrow: the summary sits above the map; a selection slides to the bottom. */
  .side.idle { order: -1; }
  .side.idle .notes:not(.open) { display: none; }
  .side.picked {
    position: sticky;
    z-index: 2;
    bottom: var(--bastide-bottom-bar, 0px);
    box-sizing: border-box;
    max-height: 44vh;
    overflow: auto;
    margin: 0 -16px -16px;
    padding: 16px;
    background: var(--bg);
    border-top: 2px solid var(--divider-color);
  }
  .side.picked .close { top: 8px; right: 8px; }

  @container layers (min-width: 600px) {
    .layer { grid-template-columns: 112px minmax(0, 1fr); gap: 16px; align-items: center; }
    .layer-name small { display: block; margin: 3px 0 0; }
  }
  @container layers (min-width: 900px) {
    .node { min-height: 30px; padding: 5px 9px; }
    .nodes { gap: 5px; }
    .groups:not(.wrap) { display: grid; grid-template-columns: var(--cols); gap: 0 14px; }
    .groups.single .nodes { justify-content: space-between; }
  }
  @container layers (min-width: 1100px) {
    .layers { grid-template-columns: minmax(0, 1fr) 300px; gap: 20px; }
    .layer { grid-template-columns: minmax(0, 1fr); gap: 6px; padding: 10px 0 14px; }
    .layer-name small { display: inline; margin: 0 0 0 8px; }
    .side, .side.idle, .side.picked {
      order: 0;
      position: sticky;
      top: 72px;
      bottom: auto;
      align-self: start;
      max-height: calc(100vh - 100px);
      overflow: auto;
      margin: 0;
      padding: 4px 0 4px 20px;
      border-top: 0;
      border-left: 1px solid var(--divider-color);
    }
    .side .close, .side.picked .close { top: -4px; right: 0; }
    .side.idle .notes:not(.open) { display: block; }
    .notes-toggle { display: none; }
  }
  @container layers (min-width: 1280px) {
    .layer { grid-template-columns: 112px minmax(0, 1fr); gap: 16px; }
    .layer-name small { display: block; margin: 3px 0 0; }
  }

  ha-card.hud .node { border-radius: 0; }
  ha-card.hud .act { border-radius: 0; transform: skewX(-12deg); }
  ha-card.hud .act > span { display: inline-block; transform: skewX(12deg); }
  ha-card.hud :is(.layer-name, .side h3, .side h4, .act) {
    font-family: var(--ha-font-family-heading, inherit);
    font-style: italic;
    font-weight: 700;
  }
  ha-card.hud .layer-name { font-size: 22px; line-height: 23px; }
  ha-card.hud .layer-name small { font-family: var(--ha-font-family-body, inherit); font-style: normal; }
  ha-card.hud .side h3 { font-size: 28px; line-height: 30px; }
  ha-card.hud .side h4 { font-size: 19px; }
  ha-card.hud .act { font-size: 17px; }
`;

// Where the reader was when Home Assistant threw a card away, by page and title.
const LEFT_PLACES = new Map();

class BastideLayersCard extends BastideCard {
  static get styles() {
    return LAYERS_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'title', selector: { text: {} } },
        { name: 'check_devices', selector: { boolean: {} } },
        { name: 'layers', selector: { object: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.layers.${schema.name}`) : undefined),
      computeHelper: (schema) => lookup(null, `editor.layers.${schema.name}_help`),
    };
  }

  static getStubConfig() {
    return {
      check_devices: false,
      layers: [
        { name: 'At home', color: 'teal', groups: [{ name: 'Living room', items: [
          { id: 'lamp', name: 'Lamp', helped_by: ['zigbee'], without: 'The wall switch still works.' },
          { id: 'sensor', name: 'Thermometer', needs: ['zigbee'] }] }] },
        { name: 'Links', color: 'blue', groups: [{ items: [{ id: 'zigbee', name: 'Zigbee', needs: ['server', 'stick'] }] }] },
        { name: 'Hardware', color: 'steel', groups: [{ items: [{ id: 'server', name: 'Server' }, { id: 'stick', name: 'Zigbee stick', needs: ['server'] }] }] },
      ],
    };
  }

  constructor() {
    super();
    this._mode = 'works';
    this._picked = null;
    this._traced = null;
  }

  setConfig(config) {
    if (config && config.layers !== undefined && !Array.isArray(config.layers)) {
      throw new Error('layers must be a list');
    }
    this._index(config || {});
    super.setConfig(config);
  }

  getCardSize() {
    return 4 + (this._config?.layers?.length || 0) * 2;
  }

  getGridOptions() {
    return { columns: 'full', min_columns: 12 };
  }

  edgeAccent() {
    return this._layers[0]?.accent || 'teal';
  }

  cardClasses() {
    return ['layers-card'];
  }

  // Turns the configuration into a flat list of nodes linked by their needs.
  _index(config) {
    const list = (value) => (value === undefined || value === null || value === false ? [] : [].concat(value));
    const nodes = new Map();
    this._layers = list(config.layers).map((layer, depth) => {
      const accent = accentName(layer?.color, ACCENTS[(depth * 3 + 4) % ACCENTS.length]);
      const groups = list(layer?.groups).map((group) => ({
        name: group?.name || '',
        items: list(group?.items).filter((item) => item && (item.id || item.name)).map((item) => {
          const id = String(item.id || item.name);
          if (nodes.has(id)) throw new Error(`Duplicate id in layers: ${id}`);
          const node = {
            ...item,
            id,
            name: String(item.name || id),
            short: String(item.short || item.name || id),
            needs: list(item.needs).map(String),
            helps: list(item.helped_by).map(String),
            updates: list(item.update),
            covers: list(item.covers),
            fix: list(item.fix).map(String),
            // The entity itself only counts as trouble when it is unavailable.
            checks: [
              ...(item.entity && item.health !== false && !NEVER_TROUBLE.includes(item.entity.split('.')[0])
                ? [{ entity: item.entity, only: 'unavailable' }] : []),
              ...list(item.health).map((check) => (typeof check === 'string' ? { entity: check } : check)),
            ],
            accent,
            depth,
          };
          nodes.set(id, node);
          return node;
        }),
      }));
      return { name: layer?.name || '', note: layer?.note || '', accent, groups };
    });
    for (const node of nodes.values()) {
      for (const need of this._needs(node)) {
        if (!nodes.has(need)) throw new Error(`Unknown id in "${node.id}": ${need}`);
      }
    }
    this._nodes = nodes;
    this._reaches = new Map();
    if (!nodes.has(this._picked)) this._picked = null;
  }

  _needs(node) {
    return [...node.needs, ...node.helps];
  }

  watchedEntities() {
    const ids = new Set();
    for (const node of this._nodes.values()) {
      for (const id of [node.entity, node.value, ...node.updates, ...node.checks.map((c) => c.entity)]) {
        if (typeof id === 'string') ids.add(id);
      }
    }
    return [...ids];
  }

  /* ---- Live state ---- */

  // 'down', 'warn' or 'ok', and null when the entity cannot tell.
  _check(check) {
    const stateObj = this._hass.states[check.entity];
    if (!stateObj) return null;
    const { state, attributes = {} } = stateObj;
    let bad = state === 'unavailable';
    if (state === 'unknown' && check.state === undefined) return null;
    if (!bad && check.only && SILENT_DOMAINS.includes(check.entity.split('.')[0])) return null;
    if (!bad && !check.only) {
      const number = toNumber(state);
      if (check.state !== undefined) bad = [].concat(check.state).map((wanted) => ({ true: 'on', false: 'off' }[wanted] || String(wanted))).includes(state);
      else if (check.above !== undefined || check.below !== undefined) {
        bad = number !== null && ((check.above !== undefined && number > check.above) || (check.below !== undefined && number < check.below));
      } else if (TROUBLE_WHEN_ON.includes(attributes.device_class)) bad = state === 'on';
      else if (TROUBLE_WHEN_OFF.includes(attributes.device_class)) bad = state === 'off';
    }
    return bad ? (check.level === 'warn' ? 'warn' : 'down') : 'ok';
  }

  // 'down', 'warn' or 'ok': the worst of the node's own signals.
  _health(node) {
    const found = node.checks.map((check) => this._check(check));
    return ['down', 'warn'].find((level) => found.includes(level)) || 'ok';
  }

  // While Home Assistant starts, everything is unavailable for a while.
  _starting() {
    const state = this._hass.config?.state;
    return Boolean(state) && state !== 'RUNNING';
  }

  _currentKey() {
    return `${super._currentKey()}|${this._starting()}`;
  }

  _watched(node) {
    return node.checks.some((check) => this._check(check) !== null);
  }

  _troubles(node) {
    return node.checks.filter((check) => ['down', 'warn'].includes(this._check(check)));
  }

  // What the sensors say, and since when. A measure that went over a limit
  // has no known start: its last change is only its last reading.
  _why(node) {
    const colon = languageOf(this._hass) === 'fr' ? ' : ' : ': ';
    return this._troubles(node).map(({ entity }) => {
      const stateObj = this._hass.states[entity];
      return `${stateObj.attributes?.friendly_name || entity}${colon}${formatState(this._hass, stateObj)}`;
    }).join(', ');
  }

  _since(node) {
    const times = this._troubles(node)
      .filter((check) => (check.above === undefined && check.below === undefined) || this._hass.states[check.entity].state === 'unavailable')
      .map((check) => Date.parse(this._hass.states[check.entity].last_changed)).filter(Number.isFinite);
    if (!times.length) return '';
    const from = new Date(Math.min(...times));
    const day = from.toDateString() === new Date().toDateString() ? {} : { weekday: 'short', day: 'numeric', month: 'short' };
    const when = new Intl.DateTimeFormat(this._hass.locale?.language || 'en', { ...day, hour: '2-digit', minute: '2-digit' }).format(from);
    return this.t('layers.since', { when });
  }

  // Nothing watches these, and the failing node needs them: they may be why.
  _suspects(node) {
    const found = new Set();
    const todo = [...node.needs];
    while (todo.length) {
      const id = todo.shift();
      const need = this._nodes.get(id);
      if (found.has(id) || this._watched(need)) continue;
      found.add(id);
      todo.push(...need.needs);
    }
    const names = [...found].map((id) => this._nodes.get(id).name).join(', ');
    return names ? this.t('layers.suspects', { names }) : '';
  }

  _value(node) {
    if (node.value === false) return '';
    const id = node.value || (VALUE_DOMAINS.includes(node.entity?.split('.')[0]) ? node.entity : null);
    const stateObj = id ? this._hass.states[id] : null;
    if (!isUsable(stateObj)) return '';
    if (id.startsWith('climate.')) {
      const now = toNumber(stateObj.attributes.current_temperature);
      return now === null ? '' : formatTemperature(this._hass, now, this._hass.config?.unit_system?.temperature || '°C');
    }
    const number = toNumber(stateObj.state);
    if (number === null) return formatState(this._hass, stateObj);
    const unit = stateObj.attributes.unit_of_measurement;
    const text = formatNumber(this._hass, Math.round(number * 10) / 10);
    return unit ? `${text} ${unit}` : text;
  }

  _lamp(node) {
    if (!LAMP_DOMAINS.includes(node.entity?.split('.')[0])) return '';
    const stateObj = this._hass.states[node.entity];
    if (!isUsable(stateObj)) return '';
    return `<span class="lamp${IDLE_STATES.includes(stateObj.state) ? '' : ' on'}"></span>`;
  }

  // Devices Home Assistant knows about that no node refers to.
  _unmapped() {
    const { devices, entities } = this._hass;
    if (this._config.check_devices === false || !devices || !entities) return [];
    const same = (pattern, text) => new RegExp(`^${String(pattern).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replace(/\*/g, '.*')}$`, 'i').test(text);
    const patterns = [...[].concat(this._config.ignore_devices || []), ...[...this._nodes.values()].flatMap((node) => node.covers)];
    const mapped = new Set(this.watchedEntities().map((id) => entities[id]?.device_id));
    const alive = new Set(Object.values(entities).filter((entity) => !entity.hidden).map((entity) => entity.device_id));
    return Object.values(devices)
      .filter((device) => device.entry_type !== 'service' && !device.disabled_by && alive.has(device.id) && !mapped.has(device.id))
      .map((device) => device.name_by_user || device.name || device.id)
      .filter((name) => !patterns.some((pattern) => same(pattern, name)))
      .sort((a, b) => a.localeCompare(b));
  }

  /* ---- Dependencies ---- */

  // Everything a node relies on, with its distance.
  _behind(id) {
    const seen = new Map([[id, 0]]);
    const todo = [id];
    while (todo.length) {
      const here = todo.shift();
      for (const need of this._needs(this._nodes.get(here))) {
        if (seen.has(need)) continue;
        seen.set(need, seen.get(here) + 1);
        todo.push(need);
      }
    }
    return seen;
  }

  // A failure climbs the layers. A node stops when something it needs stops.
  // It only gets weaker when something that helps it stops, or when something
  // it needs gets weaker.
  _outage(starts) {
    const hit = new Map(starts.map((id) => [id, { level: 2, steps: 0 }]));
    let again = true;
    while (again) {
      again = false;
      for (const node of this._nodes.values()) {
        if (starts.includes(node.id)) continue;
        const first = (ids, level) => ids.filter((id) => hit.get(id)?.level === level)
          .sort((a, b) => hit.get(a).steps - hit.get(b).steps)[0];
        let level = 2;
        let by = first(node.needs, 2);
        if (!by) {
          level = 1;
          by = first(node.helps, 2) || first(node.needs, 1);
        }
        if (by && (hit.get(node.id)?.level || 0) < level) {
          hit.set(node.id, { level, by, steps: hit.get(by).steps + 1 });
          again = true;
        }
      }
    }
    return hit;
  }

  // How many other nodes a failure would touch.
  _reach(id) {
    if (!this._reaches.has(id)) this._reaches.set(id, this._outage([id]).size - 1);
    return this._reaches.get(id);
  }

  _path(hit, id) {
    const path = [];
    for (let at = hit.get(id)?.by; at; at = hit.get(at).by) path.unshift(at);
    return path;
  }

  // What still works, from the `without` text: one text, or one per cause.
  _left(node, hit) {
    if (!node.without) return '';
    if (typeof node.without === 'string') return node.without;
    const cause = Object.keys(node.without).find((id) => hit.get(id)?.level === 2);
    return cause ? String(node.without[cause]) : '';
  }

  /* ---- Actions ---- */

  onLocal(action) {
    const at = action.indexOf(':');
    const [kind, value] = [action.slice(0, at), action.slice(at + 1)];
    if (kind === 'mode') {
      this._mode = value;
      this._traced = null;
    } else if (kind === 'pick') {
      this._picked = value && value !== this._picked ? value : null;
      this._traced = null;
    } else if (kind === 'explain') {
      this._mode = 'failure';
      this._picked = value;
      this._traced = null;
    } else if (kind === 'trace') this._traced = this._traced === value ? null : value;
    else if (kind === 'notes') this._notes = !this._notes;
    this._fresh = true;
    this._render();
    this._fresh = false;
    if ((kind === 'pick' || kind === 'explain') && this._picked) {
      const behavior = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
      this.shadowRoot.querySelector('.node.sel, .node.start')?.scrollIntoView({ block: 'nearest', behavior });
    }
  }

  // Home Assistant builds every card of a page again when its connection comes
  // back or when the dashboard changes. The page is empty for an instant and
  // goes back to the top, which hurts on a card this tall: the new card takes
  // over the selection of the old one, and its place on the page.
  connectedCallback() {
    this._page = window.location.pathname;
    const key = this._placeKey();
    const left = LEFT_PLACES.get(key);
    LEFT_PLACES.delete(key);
    const back = left && Date.now() - left.at < 5000 ? left : null;
    if (back) {
      this._mode = back.mode;
      this._picked = this._nodes?.has(back.picked) ? back.picked : null;
      this._traced = this._picked ? back.traced : null;
      this._notes = back.notes;
      this._entered = true;
    }
    this._pageTop = window.scrollY;
    this._sideTop = 0;
    this._onPageScroll = () => { this._pageTop = window.scrollY; };
    this._onSideScroll = (ev) => { if (ev.target.classList?.contains('side')) this._sideTop = ev.target.scrollTop; };
    window.addEventListener('scroll', this._onPageScroll, { passive: true });
    this.shadowRoot.addEventListener('scroll', this._onSideScroll, { capture: true, passive: true });
    super.connectedCallback();
    if (back) this._comeBack(back);
  }

  disconnectedCallback() {
    this._observer?.disconnect();
    window.removeEventListener('scroll', this._onPageScroll);
    this.shadowRoot.removeEventListener('scroll', this._onSideScroll, { capture: true });
    // Same address: the reader did not leave, the card is being replaced.
    if (window.location.pathname !== this._page) return;
    LEFT_PLACES.set(this._placeKey(), {
      at: Date.now(), page: this._pageTop, side: this._sideTop, mode: this._mode, picked: this._picked, traced: this._traced, notes: this._notes,
    });
  }

  _placeKey() {
    return `${this._page}|${this._config?.title || ''}`;
  }

  // Scrolls back as soon as the page is tall enough again, unless the reader
  // moves first.
  async _comeBack({ page, side }) {
    const signs = ['wheel', 'touchstart', 'pointerdown', 'keydown'];
    const until = Date.now() + 1500;
    let over = false;
    const stop = () => {
      over = true;
      for (const sign of signs) window.removeEventListener(sign, stop);
    };
    for (const sign of signs) window.addEventListener(sign, stop, { passive: true });
    const step = () => {
      if (over) return;
      const panel = this.shadowRoot.querySelector('.side');
      if (panel && panel.scrollTop < side) panel.scrollTop = side;
      if (window.scrollY < page) window.scrollTo({ top: page, behavior: 'instant' });
      if (window.scrollY >= page - 1 || Date.now() > until || !this.isConnected) stop();
      else requestAnimationFrame(step);
    };
    await this.shadowRoot.querySelector('ha-card')?.updateComplete;
    step();
  }

  // The pack redraws a whole card at once: keep the place in the side panel,
  // and the keyboard focus, then draw the links over the new layout.
  _render() {
    const root = this.shadowRoot;
    const scroll = this._fresh ? 0 : root.querySelector('.side')?.scrollTop;
    if (this._fresh) this._sideTop = 0;
    const focus = root.activeElement?.dataset?.local;
    super._render();
    if (scroll) root.querySelector('.side').scrollTop = scroll;
    if (focus) [...root.querySelectorAll('[data-local]')].find((el) => el.dataset.local === focus)?.focus({ preventScroll: true });
    const map = root.querySelector('.map');
    if (!map || !this.isConnected) return;
    this._drawLinks(this._fresh);
    this._observer = this._observer || new ResizeObserver(() => this._drawLinks(false));
    this._observer.disconnect();
    this._observer.observe(map);
  }

  /* ---- Drawing ---- */

  renderContent() {
    const title = this._config.title || this.t('layers.title');
    const accent = this.edgeAccent();
    if (!this._nodes.size) return ui.header({ icon: 'mdi:layers-triple', title, accent }) + ui.setup(this.t('layers.setup'));
    const seg = (mode) => `<button type="button" class="seg${this._mode === mode ? ' active' : ''}" aria-pressed="${this._mode === mode}"
      data-local="mode:${mode}"><span>${escapeHtml(this.t(`layers.${mode}`))}</span></button>`;
    const header = ui.header({ icon: 'mdi:layers-triple', title, accent });
    this._links = [];
    const marks = new Map();
    const side = this._picked
      ? (this._mode === 'failure' ? this._failurePanel(marks) : this._worksPanel(marks))
      : this._idlePanel(marks);
    const classes = [this._picked ? 'focus' : '', this._traced ? 'traced' : ''].join(' ');
    return `${header}
      <div class="segmented accent-${this._mode === 'failure' ? 'pink' : accent}">${seg('works')}${seg('failure')}</div>
      <div class="layers-root"><div class="layers">
        <div class="map ${classes}"><svg class="links" aria-hidden="true"></svg>${this._layers.map((layer) => this._layerHtml(layer, marks)).join('')}</div>
        <aside class="side ${this._picked ? 'picked' : 'idle'}" aria-live="polite">${side}</aside>
      </div></div>`;
  }

  _layerHtml(layer, marks) {
    const weight = (group) => Math.max(90, group.items.reduce((sum, node) => sum + 32 + 7 * (node.short.length + this._value(node).length), 0));
    const cols = layer.groups.map((group) => `minmax(min-content, ${weight(group)}fr)`).join(' ');
    return `
      <section class="layer accent-${layer.accent}">
        <h3 class="layer-name">${escapeHtml(layer.name)}${layer.note ? `<small>${escapeHtml(layer.note)}</small>` : ''}</h3>
        <div class="groups${layer.groups.length === 1 ? ' single' : ''}" style="--cols: ${cols}">${layer.groups.map((group) => `
          <div class="group">${group.name ? `<h4>${escapeHtml(group.name)}</h4>` : ''}
            <div class="nodes">${group.items.map((node) => this._nodeHtml(node, marks.get(node.id))).join('')}</div>
          </div>`).join('')}</div>
      </section>`;
  }

  _nodeHtml(node, mark = {}) {
    const value = this._value(node);
    const update = node.updates.some((id) => this._hass.states[id]?.state === 'on');
    const pressed = this._picked === node.id;
    return `<button type="button" class="node ${mark.cls || ''}" style="--d: ${mark.delay || 0}" data-node="${escapeHtml(node.id)}"
      data-local="pick:${escapeHtml(node.id)}" aria-pressed="${pressed}">${node.watch ? '<span class="mark"></span>' : ''}${this._lamp(node)}<span class="txt">${escapeHtml(node.short)}</span>${
      value ? `<span class="val">${escapeHtml(value)}</span>` : ''}${
      update ? `<span class="up" title="${escapeHtml(this.t('layers.update'))}"><ha-icon icon="mdi:arrow-up-bold"></ha-icon></span>` : ''}</button>`;
  }

  _names(ids) {
    return ids.map((id) => `<button type="button" class="go-to" data-local="pick:${escapeHtml(id)}">${escapeHtml(this._nodes.get(id).name)}</button>`).join(', ');
  }

  _close() {
    return `<button type="button" class="close" data-local="pick:" aria-label="${escapeHtml(this.t('layers.close'))}"><ha-icon icon="mdi:close"></ha-icon></button>`;
  }

  // Nothing selected: is everything fine right now?
  _idlePanel(marks) {
    const nodes = [...this._nodes.values()];
    const down = nodes.filter((node) => this._health(node) === 'down');
    const warn = nodes.filter((node) => this._health(node) === 'warn');
    const hit = this._outage(down.map((node) => node.id));
    for (const [id, { level }] of hit) marks.set(id, { cls: down.some((node) => node.id === id) ? 'down' : 'low', level });
    for (const node of warn) if (!marks.has(node.id)) marks.set(node.id, { cls: 'low' });
    const blind = nodes.filter((node) => node.health !== false && !this._watched(node)).sort((a, b) => this._reach(b.id) - this._reach(a.id));
    for (const node of blind) if (!marks.has(node.id)) marks.set(node.id, { cls: 'blind' });
    // A failure explained by another one is a symptom: only list the causes.
    const causes = down.filter((node) => {
      const behind = this._behind(node.id);
      return !down.some((other) => other !== node && behind.has(other.id));
    });
    const cases = (list, action, colour) => list.map((node) => {
      const touched = action === 'explain' ? this._reach(node.id) : 0;
      const lines = [
        this._why(node),
        this._since(node),
        touched ? this.t(touched === 1 ? 'layers.touched_one' : 'layers.touched', { count: touched }) : '',
        this._suspects(node),
        node.fix.length ? this.t('layers.try', { step: node.fix[0] }) : '',
      ].filter(Boolean);
      return `<button type="button" class="case" style="--case: var(--${colour})" data-local="${action}:${escapeHtml(node.id)}"><b>${escapeHtml(node.name)}</b>
        <small>${lines.map(escapeHtml).join('<br>')}</small></button>`;
    }).join('');
    const watch = nodes.filter((node) => node.watch);
    const missing = this.watchedEntities().filter((id) => !this._hass.states[id]);
    const unmapped = this._unmapped();
    const updates = nodes.filter((node) => node.updates.some((id) => this._hass.states[id]?.state === 'on'));
    const notes = [
      watch.length ? `<h4>${escapeHtml(this.t('layers.watch'))} (${watch.length})</h4>${watch.map((node) => `
        <button type="button" class="case" style="--case: var(--low)" data-local="pick:${escapeHtml(node.id)}"><b>${escapeHtml(node.name)}</b><small>${escapeHtml(node.watch)}</small></button>`).join('')}` : '',
      updates.length ? `<h4>${escapeHtml(this.t('layers.updates'))} (${updates.length})</h4><p class="soft-text">${this._names(updates.map((node) => node.id))}</p>` : '',
      unmapped.length ? `<h4>${escapeHtml(this.t('layers.unmapped'))} (${unmapped.length})</h4><p class="soft-text">${escapeHtml(unmapped.join(', '))}</p>` : '',
      missing.length ? `<h4>${escapeHtml(this.t('layers.missing'))} (${missing.length})</h4><p class="soft-text">${escapeHtml(missing.join(', '))}</p>` : '',
      blind.length ? `<h4>${escapeHtml(this.t('layers.blind'))} (${blind.length})</h4><p class="soft-text">${escapeHtml(this.t('layers.blind_hint'))}</p>
        <p class="soft-text">${this._names(blind.map((node) => node.id))}</p>` : '',
    ].filter(Boolean);
    const starting = this._starting();
    const accent = starting ? 'steel' : down.length ? 'pink' : warn.length ? 'yellow' : 'green';
    const headline = starting ? this.t('layers.starting') : causes.length
      ? this.t(causes.length === 1 ? 'layers.down_one' : 'layers.down', { count: causes.length, name: causes[0].name })
      : this.t(warn.length ? 'layers.weak' : blind.length ? 'layers.quiet' : 'layers.fine');
    const counts = blind.length ? `${this.t('layers.counts', { seen: nodes.filter((node) => this._watched(node)).length, blind: blind.length })} ` : '';
    return `${ui.status({ headline, reason: starting ? this.t('layers.starting_hint') : `${counts}${this.t(`layers.${this._mode}_hint`)}`, accent })}
      ${cases(causes, 'explain', 'bad')}${cases(warn, 'pick', 'low')}
      ${notes.length ? `<button type="button" class="act notes-toggle" data-local="notes:" aria-expanded="${Boolean(this._notes)}"><span>${escapeHtml(this.t('layers.notes'))}</span></button>
        <div class="notes${this._notes ? ' open' : ''}">${notes.join('')}</div>` : ''}`;
  }

  // The failure going on right now, if any.
  _trouble(node) {
    const health = this._health(node);
    if (health === 'ok') return '';
    const lines = [this._why(node), this._since(node), health === 'down' ? this._suspects(node) : ''].filter(Boolean);
    return `<p class="tip${health === 'down' ? ' bad' : ''}"><b>${escapeHtml(lines[0])}</b>${lines.slice(1).map((line) => `<br>${escapeHtml(line)}`).join('')}</p>`;
  }

  _fix(node) {
    if (!node.fix.length) return '';
    const steps = node.fix.length === 1 ? `<p>${escapeHtml(node.fix[0])}</p>` : `<ol>${node.fix.map((step) => `<li>${escapeHtml(step)}</li>`).join('')}</ol>`;
    return `<h4>${escapeHtml(this.t('layers.fix'))}</h4>${steps}`;
  }

  _doc(node) {
    if (!node.doc) return '';
    const doc = String(node.doc);
    const text = escapeHtml(doc.replace(/^https?:\/\//, ''));
    return `<div class="fact"><span>${escapeHtml(this.t('layers.doc'))}</span><span>${/^(https?:\/\/|\/)/.test(doc)
      ? `<a href="${escapeHtml(doc)}" target="_blank" rel="noopener noreferrer">${text}</a>` : text}</span></div>`;
  }

  // What stands behind the selected node, layer by layer.
  _worksPanel(marks) {
    const node = this._nodes.get(this._picked);
    const behind = this._behind(node.id);
    const users = [...this._nodes.values()].filter((other) => this._needs(other).includes(node.id));
    for (const other of users) marks.set(other.id, { cls: 'use' });
    for (const [id, steps] of behind) marks.set(id, { cls: id === node.id ? 'sel' : 'on', delay: steps });
    // Skip a direct link when a longer path already leads there.
    const reach = new Map([...behind.keys()].map((id) => [id, this._behind(id)]));
    for (const [id, steps] of behind) {
      const from = this._nodes.get(id);
      const needs = this._needs(from);
      for (const need of needs) {
        if (needs.some((other) => other !== need && reach.get(other).has(need))) continue;
        this._links.push({ from: id, to: need, soft: from.helps.includes(need), colour: `--bc-${this._nodes.get(need).accent}`, steps });
      }
    }
    if (users.length < MAX_LINKS) {
      for (const other of users) {
        if (!behind.has(other.id)) this._links.push({ from: other.id, to: node.id, soft: other.helps.includes(node.id), colour: '--divider-color', steps: 0 });
      }
    }
    const parts = this._layers.map((layer, depth) => [layer, [...behind.keys()].filter((id) => id !== node.id && this._nodes.get(id).depth === depth)])
      .filter(([, ids]) => ids.length)
      .map(([layer, ids]) => `<div class="part accent-${layer.accent}"><b>${escapeHtml(layer.name)}</b><span>${this._names(ids)}</span></div>`).join('');
    const link = /^(https?:\/\/|\/)/.test(node.link || '') ? node.link : '';
    return `${this._close()}<div class="accent-${node.accent}"><h3>${escapeHtml(node.name)}</h3></div>
      ${node.about ? `<p>${escapeHtml(node.about)}</p>` : ''}
      ${node.watch ? `<p class="tip"><b>${escapeHtml(this.t('layers.watch'))}.</b> ${escapeHtml(node.watch)}</p>` : ''}
      ${this._trouble(node)}${this._health(node) === 'ok' ? '' : this._fix(node)}
      ${node.health !== false && !this._watched(node) ? `<p class="soft-text">${escapeHtml(this.t('layers.blind_one'))}</p>` : ''}
      ${this._facts(node)}
      ${node.address ? `<div class="fact"><span>${escapeHtml(this.t('layers.address'))}</span><span>${escapeHtml(node.address)}</span></div>` : ''}
      ${link ? `<div class="fact"><span>${escapeHtml(this.t('layers.link'))}</span><span><a href="${escapeHtml(link)}" target="_blank" rel="noopener noreferrer">${escapeHtml(link.replace(/^https?:\/\//, ''))}</a></span></div>` : ''}
      ${this._doc(node)}
      ${parts ? `<h4>${escapeHtml(this.t('layers.behind'))}</h4>${parts}` : ''}
      ${users.length ? `<h4>${escapeHtml(this.t('layers.serves'))}</h4><p>${this._names(users.map((other) => other.id))}</p>` : ''}
      <button type="button" class="act alert" data-local="explain:${escapeHtml(node.id)}"><span>${escapeHtml(this.t('layers.what_if'))}</span></button>`;
  }

  // The node's entities, live. Each opens its details.
  _facts(node) {
    const ids = [...new Set([node.entity, node.value, ...node.checks.map((check) => check.entity), ...node.updates].filter((id) => typeof id === 'string'))];
    return ids.map((id) => {
      const stateObj = this._hass.states[id];
      if (!stateObj) return `<div class="fact"><span>${escapeHtml(id)}</span><span>${escapeHtml(this.t('entities.missing'))}</span></div>`;
      const levels = node.checks.filter((check) => check.entity === id).map((check) => this._check(check));
      const tone = levels.includes('down') ? ' bad' : levels.includes('warn') ? ' warn' : '';
      return `<button type="button" class="fact${tone}" data-entity="${escapeHtml(id)}"><span>${escapeHtml(stateObj.attributes?.friendly_name || id)}</span><span>${escapeHtml(formatState(this._hass, stateObj))}</span></button>`;
    }).join('');
  }

  // What the selected node would take down with it, and why.
  _failurePanel(marks) {
    const node = this._nodes.get(this._picked);
    const hit = this._outage([node.id]);
    const traced = this._traced ? new Set(JSON.parse(this._traced).flatMap((id) => [id, ...this._path(hit, id)])) : null;
    for (const [id, { level, by, steps }] of hit) {
      const cls = id === node.id ? 'start' : level === 2 ? 'down' : 'low';
      marks.set(id, { cls: `${cls}${traced?.has(id) ? ' trace' : ''}`, delay: steps });
      if (by) this._links.push({ from: id, to: by, soft: level === 1, colour: level === 2 ? '--bad' : '--low', steps, faint: true });
    }
    if (traced) this._links = this._links.filter((item) => traced.has(item.from) && traced.has(item.to));
    else if (this._links.length > MAX_LINKS) this._links = [];
    const visible = Number.isInteger(this._config.visible_layers) ? this._config.visible_layers : 1;
    const others = [...hit.keys()].filter((id) => id !== node.id).map((id) => this._nodes.get(id)).sort((a, b) => a.depth - b.depth);
    const seen = others.filter((other) => other.depth < visible);
    const hidden = others.filter((other) => other.depth >= visible);
    const block = (level, key, tone, colour) => {
      // Same effect and same origin: one line for all.
      const packs = new Map();
      for (const other of seen.filter((item) => hit.get(item.id).level === level)) {
        const path = this._path(hit, other.id).slice(1);
        const left = level === 1 ? this._left(other, hit) : '';
        const pack = packs.get(`${left}|${path[0] || ''}`) || { left, path, ids: [] };
        pack.ids.push(other.id);
        pack.path = pack.path.filter((id) => path.includes(id));
        packs.set(`${left}|${path[0] || ''}`, pack);
      }
      if (!packs.size) return '';
      const count = [...packs.values()].reduce((sum, pack) => sum + pack.ids.length, 0);
      return `<h4 class="${tone}">${escapeHtml(this.t(key))} (${count})</h4>${[...packs.values()].map((pack) => {
        const key2 = JSON.stringify(pack.ids);
        return `<button type="button" class="case" style="--case: var(${colour})" data-local="trace:${escapeHtml(key2)}" aria-pressed="${this._traced === key2}">
          <b>${escapeHtml(pack.ids.map((id) => this._nodes.get(id).name).join(', '))}</b>
          ${pack.left ? `<small>${escapeHtml(pack.left)}</small>` : ''}
          ${pack.path.length ? `<small>${escapeHtml(this.t('layers.because', { path: pack.path.map((id) => this._nodes.get(id).name).join(' › ') }))}</small>` : ''}</button>`;
      }).join('')}`;
    };
    const summary = seen.length ? 'layers.trace_hint' : hidden.length ? 'layers.unseen' : 'layers.alone';
    return `${this._close()}<h3>${escapeHtml(this.t('layers.failed', { name: node.name }))}</h3>
      ${this._trouble(node)}${this._fix(node)}${this._doc(node)}
      <p class="soft-text">${escapeHtml(this.t(summary))}</p>
      ${block(2, 'layers.stops', 'bad', '--bad')}${block(1, 'layers.weaker', 'warn', '--low')}
      ${hidden.length ? `<h4>${escapeHtml(this.t('layers.technical'))}</h4><p class="soft-text">${escapeHtml(hidden.map((other) => other.name).join(', '))}</p>` : ''}
      <button type="button" class="act" data-local="mode:works"><span>${escapeHtml(this.t('layers.works'))}</span></button>`;
  }

  _drawLinks(animate) {
    const map = this.shadowRoot.querySelector('.map');
    if (!map) return;
    // Columns need room: let the groups wrap when they would overflow.
    const groups = [...map.querySelectorAll('.groups')];
    for (const row of groups) row.classList.remove('wrap');
    for (const row of groups) row.classList.toggle('wrap', row.scrollWidth > row.clientWidth + 1);
    const svg = map.querySelector('.links');
    const zoom = zoomOf(map);
    const boxOf = (el) => {
      const box = el.getBoundingClientRect();
      return new DOMRect(box.x / zoom, box.y / zoom, box.width / zoom, box.height / zoom);
    };
    const frame = boxOf(map);
    const boxes = new Map([...map.querySelectorAll('.node')].map((el) => [el.dataset.node, boxOf(el)]));
    svg.classList.toggle('go', Boolean(animate));
    svg.innerHTML = (this._links || []).map(({ from, to, soft, colour, steps, faint }) => {
      const a = boxes.get(from);
      const b = boxes.get(to);
      if (!a || !b) return '';
      const x1 = a.left + a.width / 2 - frame.left;
      const x2 = b.left + b.width / 2 - frame.left;
      let d;
      if (Math.abs(a.top - b.top) < 12) {
        const [y1, y2] = [a.bottom - frame.top, b.bottom - frame.top];
        d = `M${x1} ${y1} C${x1} ${y1 + 26} ${x2} ${y2 + 26} ${x2} ${y2}`;
      } else {
        const below = b.top > a.top;
        const y1 = (below ? a.bottom : a.top) - frame.top;
        const y2 = (below ? b.top : b.bottom) - frame.top;
        const bend = (y2 - y1) / 2;
        d = `M${x1} ${y1} C${x1} ${y1 + bend} ${x2} ${y2 - bend} ${x2} ${y2}`;
      }
      return `<path class="${soft ? 'soft' : ''}" d="${d}" style="stroke: var(${colour}); --o: ${faint ? 0.6 : 0.9}; animation-delay: ${steps * 70}ms"></path>`;
    }).join('');
  }
}

/* ------------------------------------------------------------------------ */
/* Weather, shared by the clock and weather cards                           */
/* ------------------------------------------------------------------------ */

// weather supported_features bits, by forecast type.
const FORECAST_FEATURES = { daily: 1, hourly: 2 };
const FORECAST_COLUMNS = 5;
const FORECAST_RETRY_MS = 30000;

// Icon and accent of each weather condition of Home Assistant.
const CONDITIONS = {
  'clear-night': ['mdi:weather-night', 'violet'],
  cloudy: ['mdi:weather-cloudy', 'steel'],
  exceptional: ['mdi:alert-circle-outline', 'orange'],
  fog: ['mdi:weather-fog', 'steel'],
  hail: ['mdi:weather-hail', 'blue'],
  lightning: ['mdi:weather-lightning', 'orange'],
  'lightning-rainy': ['mdi:weather-lightning-rainy', 'orange'],
  partlycloudy: ['mdi:weather-partly-cloudy', 'yellow'],
  pouring: ['mdi:weather-pouring', 'blue'],
  rainy: ['mdi:weather-rainy', 'blue'],
  snowy: ['mdi:weather-snowy', 'steel'],
  'snowy-rainy': ['mdi:weather-snowy-rainy', 'blue'],
  sunny: ['mdi:weather-sunny', 'yellow'],
  windy: ['mdi:weather-windy', 'steel'],
  'windy-variant': ['mdi:weather-windy-variant', 'steel'],
};
const NIGHT_CONDITIONS = {
  partlycloudy: ['mdi:weather-night-partly-cloudy', 'violet'],
  sunny: ['mdi:weather-night', 'violet'],
};

// Alert states that are worth a warning: the colours used by weather services,
// and binary sensors.
const ALERT_LEVELS = { yellow: 'yellow', jaune: 'yellow', orange: 'orange', red: 'red', rouge: 'red', on: 'on' };

// The forecasts of a weather entity, sent by Home Assistant each time they
// change. A card hands over every new `hass`: the feed starts again when the
// entity changes, and when it comes back after a restart. A wall display keeps
// the same page open for weeks.
class ForecastFeed {
  constructor(onChange) {
    this.onChange = onChange;
    this.key = '';
    this.entityId = '';
    this.daily = [];
    this.hourly = [];
    this.stops = [];
    this.timers = [];
  }

  sync(hass, entityId, types) {
    const stateObj = entityId ? hass.states[entityId] : undefined;
    const ready = stateObj && stateObj.state !== 'unavailable' && hass.connected !== false;
    const key = ready ? entityId : '';
    if (key === this.key) return;
    this.stop();
    if (entityId !== this.entityId) {
      this.entityId = entityId;
      this.daily = [];
      this.hourly = [];
    }
    if (!key) return;
    this.key = key;
    const features = toNumber(stateObj.attributes?.supported_features) || 0;
    for (const type of types) {
      if (features & FORECAST_FEATURES[type]) this._subscribe(hass.connection, type);
    }
  }

  async _subscribe(connection, type) {
    const run = this.run;
    try {
      const stop = await connection.subscribeMessage((message) => {
        if (run !== this.run) return;
        this[type] = message.forecast || [];
        this.onChange();
      }, { type: 'weather/subscribe_forecast', forecast_type: type, entity_id: this.key }, { resubscribe: false });
      if (run === this.run) this.stops.push(stop);
      else this._end(stop);
    } catch (err) {
      // While Home Assistant starts, the entity is not there yet.
      if (run === this.run) this.timers.push(setTimeout(() => this._subscribe(connection, type), FORECAST_RETRY_MS));
    }
  }

  // Ending a subscription fails when the connection is already gone: no matter.
  async _end(stop) {
    try {
      await stop();
    } catch (err) {
      // Nothing left to end.
    }
  }

  stop() {
    this.run = {};
    this.key = '';
    this.timers.forEach(clearTimeout);
    this.timers = [];
    this.stops.forEach((stop) => this._end(stop));
    this.stops = [];
  }
}

// Within a day of now, from the next sunrise and sunset.
function isNight(hass, time) {
  const a = hass.states['sun.sun']?.attributes || {};
  const rising = Date.parse(a.next_rising);
  const setting = Date.parse(a.next_setting);
  if (!rising || !setting) return false;
  return setting < rising ? time >= setting && time < rising : time < rising || time >= setting;
}

function conditionLook(hass, condition, time) {
  const night = time !== undefined && isNight(hass, time) ? NIGHT_CONDITIONS[condition] : undefined;
  const [icon, accent] = night || CONDITIONS[condition] || ['mdi:weather-cloudy', 'steel'];
  return { icon, accent };
}

// 'Math.round' can give -0, which would be written "-0".
function wholeDegrees(hass, value) {
  const number = toNumber(value);
  return number === null ? '–' : `${formatNumber(hass, Math.round(number) || 0, 0)}°`;
}

// One column every two hours from the next hour on, each with the rain that
// falls until the next column.
function comingHours(forecast, count = FORECAST_COLUMNS) {
  const now = Date.now();
  const hours = forecast
    .map((item) => ({ ...item, time: Date.parse(item.datetime) }))
    .filter((item) => item.time > now)
    .sort((a, b) => a.time - b.time);
  const columns = [];
  for (const hour of hours) {
    const last = columns[columns.length - 1];
    if (last && hour.time < last.time + 2 * HOUR_MS) {
      last.rain = last.rain === null ? toNumber(hour.precipitation) : last.rain + (toNumber(hour.precipitation) || 0);
      last.chance = Math.max(last.chance, toNumber(hour.precipitation_probability) || 0);
    } else {
      if (columns.length === count) break;
      columns.push({ ...hour, rain: toNumber(hour.precipitation), chance: toNumber(hour.precipitation_probability) || 0 });
    }
  }
  return columns;
}

// Today, then the days after it.
function comingDays(hass, forecast, count = FORECAST_COLUMNS) {
  const dateOf = (date) => formatHome(hass, date, { year: 'numeric', month: 'numeric', day: 'numeric' });
  const today = dateOf(new Date());
  const days = forecast.map((item) => ({ ...item, time: Date.parse(item.datetime) })).filter((item) => item.time);
  const index = days.findIndex((item) => dateOf(new Date(item.time)) === today);
  return {
    today: days[index],
    next: days.filter((item, i) => (index < 0 ? item.time > Date.now() : i > index)).slice(0, count),
  };
}

// The alert to show, or nothing while all is quiet.
function alertHtml(card, entityId) {
  const stateObj = entityId ? card._hass.states[entityId] : undefined;
  const level = ALERT_LEVELS[String(stateObj?.state).toLowerCase()];
  if (!level) return '';
  return `
    <button type="button" class="alert alert-${level}" data-entity="${escapeHtml(entityId)}">
      <ha-icon icon="mdi:alert"></ha-icon><span>${escapeHtml(card.t(`weather.alert_${level}`))}</span></button>`;
}

// The same alert in full: some services give one level per kind of weather, as
// attributes of the sensor.
function alertDetailsHtml(card, entityId) {
  const stateObj = entityId ? card._hass.states[entityId] : undefined;
  const levelOf = (value) => ALERT_LEVELS[String(value).toLowerCase()];
  const level = levelOf(stateObj?.state);
  if (!level) return '';
  const text = card.t(`weather.alert_${level}`);
  const kinds = Object.entries(stateObj.attributes || {})
    .filter(([, value]) => typeof value === 'string' && levelOf(value) === level)
    .map(([name]) => name);
  const label = kinds.length
    ? card.t('weather.alert_named', { name: kinds.join(', '), level: text.charAt(0).toLowerCase() + text.slice(1) }) : text;
  return `<span class="alert alert-${level}"><ha-icon icon="mdi:alert"></ha-icon><span>${escapeHtml(label)}</span></span>`;
}

const WEATHER_NOW_STYLES = `
  .now {
    min-width: 0;
    display: flex;
    align-items: center;
    gap: 12px;
  }
  .now-main {
    display: flex;
    align-items: center;
    gap: 12px;
    font-size: 40px;
    line-height: 50px;
    font-weight: 600;
    white-space: nowrap;
    --mdc-icon-size: 54px;
  }
  .now-main ha-icon { flex-shrink: 0; color: var(--accent); }
  .now-lines {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 14px;
    line-height: 19px;
    white-space: nowrap;
    color: var(--secondary-text-color);
  }
  .now-condition {
    font-size: 15px;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .alert {
    display: inline-flex;
    align-items: center;
    gap: 5px;
    font-size: 14px;
    line-height: 19px;
    font-weight: 600;
    white-space: nowrap;
    color: var(--accent);
    --mdc-icon-size: 15px;
  }
  .alert-yellow { --accent: var(--bc-yellow); }
  .alert-orange, .alert-on { --accent: var(--bc-orange); }
  .alert-red { --accent: var(--error-color, #db4437); }
  ha-card.hud .now-main {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 49px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .now-condition {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 17px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`;

// The weather right now: icon, temperature, condition, range of the day. The
// temperature comes from the home's own sensor when the card has one.
function weatherNowHtml(card, { entityId, alertEntity, temperature = null, today, wind = false }) {
  const hass = card._hass;
  const stateObj = hass.states[entityId];
  if (!isUsable(stateObj)) return `<span class="reason">${escapeHtml(card.t('weather.unavailable'))}</span>`;
  const a = stateObj.attributes || {};
  const { icon, accent } = conditionLook(hass, stateObj.state, Date.now());
  const degrees = temperature ?? toNumber(a.temperature);
  const name = lookup(hass, `weather.conditions.${stateObj.state}`) || formatState(hass, stateObj);
  const lines = [];
  if (toNumber(today?.temperature) !== null && toNumber(today?.templow) !== null) {
    lines.push(card.t('weather.range', { low: wholeDegrees(hass, today.templow), high: wholeDegrees(hass, today.temperature) }));
  }
  if (wind && toNumber(a.wind_speed) !== null) {
    lines.push(card.t('weather.wind', { value: `${formatNumber(hass, Math.round(a.wind_speed), 0)} ${a.wind_speed_unit || ''}`.trim() }));
  }
  const entity = `data-entity="${escapeHtml(entityId)}"`;
  return `
    <div class="now" role="group" aria-label="${escapeHtml(card.t('weather.now'))}">
      <button type="button" class="now-main accent-${accent}" ${entity}>
        <ha-icon icon="${icon}"></ha-icon><span>${degrees === null ? '–' : `${escapeHtml(formatNumber(hass, degrees))}°`}</span></button>
      <div class="now-lines">
        <button type="button" class="now-condition" ${entity}>${escapeHtml(name)}</button>
        ${lines.map((line) => `<span>${escapeHtml(line)}</span>`).join('')}
        ${alertHtml(card, alertEntity)}
      </div>
    </div>`;
}

/* ------------------------------------------------------------------------ */
/* 4l. Clock card                                                           */
/* ------------------------------------------------------------------------ */

const liveHass = () => document.querySelector('home-assistant')?.hass || lastHass;

// A date in the home's time zone, written as set in the Home Assistant profile.
function formatHome(hass, date, options) {
  const locale = hass?.locale?.language || hass?.language || 'en';
  const format = hass?.locale?.time_format;
  const hour12 = format === '12' ? true : (format === '24' ? false : undefined);
  const settings = options.hour ? { ...options, hour12 } : options;
  try {
    return new Intl.DateTimeFormat(locale, { ...settings, timeZone: hass?.config?.time_zone || undefined }).format(date);
  } catch (err) {
    return new Intl.DateTimeFormat(locale, settings).format(date);
  }
}

function clockTexts(hass) {
  const now = new Date();
  const day = { day: 'numeric', month: 'long' };
  return {
    time: formatHome(hass, now, { hour: '2-digit', minute: '2-digit' }),
    date: formatHome(hass, now, { weekday: 'long', ...day }),
    weekday: formatHome(hass, now, { weekday: 'long' }),
    day: formatHome(hass, now, day),
  };
}

// The full-screen clock of a wall display. It belongs to the page, not to the
// card: the time must come back even when another view has been opened since.
const screensaver = {
  config: null,
  timer: null,
  dialog: null,
  touched: 0,
  sleptAt: 0,
  wasPaused: false,
  dim: false,

  start(config, font) {
    this.config = config;
    this.font = font;
    if (this.timer) return;
    // Opened by itself, the page starts on the clock. Opened by a touch, it
    // stays awake like after any other touch.
    this.touched = navigator.userActivation?.hasBeenActive ? Date.now() : 0;
    this.onTouch = () => { this.touched = Date.now(); };
    for (const type of ['pointerdown', 'keydown', 'wheel']) {
      window.addEventListener(type, this.onTouch, { capture: true, passive: true });
    }
    this.timer = setInterval(() => this.tick(), 1000);
    this.tick();
  },

  stop() {
    if (!this.timer) return;
    clearInterval(this.timer);
    this.timer = null;
    for (const type of ['pointerdown', 'keydown', 'wheel']) {
      window.removeEventListener(type, this.onTouch, { capture: true });
    }
    this.close();
  },

  // True while the entity of a rule ({ entity, states }) is in one of its states.
  matches(rule) {
    const state = rule?.entity ? liveHass()?.states?.[rule.entity]?.state : undefined;
    return state !== undefined && [].concat(rule.states ?? []).map(String).includes(state);
  },

  // Nobody home, for example: some states keep the dashboard on screen, others
  // turn the clock down. Both start on the chosen view.
  tick() {
    const { screensaver: minutes, screensaver_pause: pause, screensaver_dim: dim } = this.config;
    const paused = this.matches(pause);
    const wasDim = this.dim;
    this.dim = !paused && this.matches(dim);
    if ((paused && !this.wasPaused) || (this.dim && !wasDim)) this.goHome();
    this.wasPaused = paused;
    const delay = this.dim ? toNumber(dim.after) ?? 1 : minutes;
    if (paused) {
      this.close();
    } else if (this.dialog) {
      this.update();
    // A card open in large is being looked at: the clock waits for it.
    } else if ((this.dim || !expanded.card) && Date.now() - this.touched >= delay * 60000) {
      this.open();
    }
  },

  goHome() {
    const path = this.config.screensaver_path;
    if (!path || path === window.location.pathname) return;
    window.history.pushState(null, '', path);
    window.dispatchEvent(new CustomEvent('location-changed', { detail: { replace: false } }));
  },

  // A modal dialog sits above everything, including a dialog left open.
  open() {
    if (this.dialog) return;
    expanded.close();
    const dialog = document.createElement('dialog');
    dialog.className = 'bastide-screensaver';
    dialog.setAttribute('aria-label', translate(liveHass(), 'clock.wake'));
    dialog.innerHTML = `
      <style>
        .bastide-screensaver {
          position: fixed;
          inset: 0;
          width: 100vw;
          height: 100vh;
          max-width: none;
          max-height: none;
          margin: 0;
          padding: 0;
          border: 0;
          box-sizing: border-box;
          overflow: hidden;
          outline: none;
          cursor: pointer;
          user-select: none;
          background: #000;
          color: #f3f6fb;
          font-family: ${this.font || 'inherit'};
        }
        .bastide-screensaver[open] {
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 2vh;
        }
        .bastide-screensaver-time {
          font-size: min(34vw, 62vh);
          line-height: 1;
          font-weight: 800;
          font-variant-numeric: tabular-nums;
        }
        .bastide-screensaver-date {
          font-size: min(5vw, 9vh);
          line-height: 1.2;
          font-weight: 600;
          color: #9aa6bd;
        }
        .bastide-screensaver-date::first-letter { text-transform: uppercase; }
        .bastide-screensaver-text {
          position: absolute;
          left: 0;
          right: 0;
          bottom: 6vh;
          text-align: center;
          font-size: min(3.2vw, 6vh);
          line-height: 1.2;
          font-weight: 600;
        }
        .bastide-screensaver.dim > div {
          color: #f3f6fb;
          opacity: var(--bastide-dim);
        }
      </style>
      <div class="bastide-screensaver-time"></div>
      <div class="bastide-screensaver-date"></div>
      <div class="bastide-screensaver-text"></div>`;
    // On the click, not on the press: the press would end on what is below.
    dialog.addEventListener('click', () => this.wake());
    dialog.addEventListener('cancel', (ev) => {
      ev.preventDefault();
      this.wake();
    });
    document.body.appendChild(dialog);
    this.dialog = dialog;
    this.sleptAt = Date.now();
    this.update();
    dialog.showModal();
  },

  update() {
    const { time, date } = clockTexts(liveHass());
    const set = (name, text) => {
      const el = this.dialog.querySelector(`.bastide-screensaver-${name}`);
      if (el.textContent !== text) el.textContent = text;
    };
    set('time', time);
    set('date', date);
    const dim = this.dim ? this.config.screensaver_dim : {};
    const brightness = Math.min(100, Math.max(1, toNumber(dim.brightness) ?? 20));
    set('text', String(dim.text ?? ''));
    this.dialog.classList.toggle('dim', this.dim);
    this.dialog.style.setProperty('--bastide-dim', String(brightness / 100));
  },

  close() {
    this.dialog?.close();
    this.dialog?.remove();
    this.dialog = null;
  },

  // Woken at once, someone was still reading: leave the page as it was.
  // Otherwise, and when the clock was turned down, come back to the chosen view.
  wake() {
    const asleep = Date.now() - this.sleptAt;
    this.touched = Date.now();
    this.close();
    if (asleep > 60000 || this.dim) this.goHome();
  },
};

// A wall display gives its whole screen to one view: the menu and the top bar
// of Home Assistant are hidden as long as the card that asks for it is on the
// page. Both live in elements above the card, so the rules are added there.
const FULL_SCREEN_RULES = {
  'ha-drawer': `
    .sidebar-shell { display: none !important; }
    .app-content { padding-inline-start: 0 !important; }`,
  'hui-root': `
    :host {
      --header-height: 0px !important;
      --ha-view-sections-row-gap: 16px !important;
      --ha-view-sections-column-gap: 24px !important;
      --ha-section-grid-row-gap: 16px !important;
      --ha-section-grid-column-gap: 16px !important;
    }
    .header { display: none !important; }`,
};

const fullScreen = {
  card: null,
  styles: [],

  open(card) {
    if (this.card === card || this.card?.isConnected) return;
    this.close(this.card);
    this.card = card;
    for (let node = card; node; node = node.parentNode || node.host) {
      const rules = FULL_SCREEN_RULES[node.localName];
      if (!rules || !node.shadowRoot) continue;
      const style = document.createElement('style');
      style.textContent = rules;
      node.shadowRoot.appendChild(style);
      this.styles.push(style);
    }
  },

  close(card) {
    if (this.card !== card) return;
    for (const style of this.styles) style.remove();
    this.styles = [];
    this.card = null;
  },
};

const CLOCK_STYLES = `
  .clock {
    align-self: flex-end;
    font-size: 38px;
    line-height: 44px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: var(--primary-text-color);
  }
  ha-card.hud .clock {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 46px;
    font-style: italic;
    font-weight: 800;
  }

  /* Bar layout: the time with the date, then the outdoor temperature. */
  .bar {
    flex: 1;
    min-height: 62px;
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    justify-content: space-between;
    gap: 8px 24px;
  }
  .bar-group {
    display: flex;
    align-items: center;
    gap: 16px;
  }
  .bar-lines {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    font-size: 18px;
    line-height: 24px;
    font-weight: 600;
    white-space: nowrap;
  }
  .bar-lines span { display: block; }
  .bar-lines span::first-letter { text-transform: uppercase; }
  .bar-soft { color: var(--secondary-text-color); }
  .bar .clock { align-self: center; font-size: 58px; line-height: 62px; }
  .bar-outdoor { font-size: 36px; line-height: 44px; font-weight: 600; white-space: nowrap; }
  .bar-small { font-size: 14px; line-height: 18px; }
  .bar-small .bar-soft { font-weight: 400; }
  ha-card.hud .bar .clock { font-size: 71px; }
  ha-card.hud .bar-lines { font-family: var(--ha-font-family-heading, inherit); font-size: 21px; }
  ha-card.hud .bar-outdoor {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 43px;
    font-style: italic;
    font-weight: 800;
  }
  ha-card.hud .bar-small { font-family: inherit; font-size: 14px; }
  /* The weather takes more room than a temperature. */
  .bar.weather { gap: 8px 16px; }
  .bar.weather .bar-group { gap: 13px; }
  .bar.weather .now, .bar.weather .now-main { gap: 10px; }
  .bar.weather .clock { font-size: 52px; }
  ha-card.hud .bar.weather .clock { font-size: 63px; }
  ha-card.hud .bar.weather .now-main { font-size: 46px; }
  ha-card.hud .bar-season {
    font-family: var(--ha-font-family-heading, inherit);
    font-size: 16px;
    font-weight: 700;
    letter-spacing: 0.06em;
    text-transform: uppercase;
  }
`;

class BastideClockCard extends BastideCard {
  static get styles() {
    return CLOCK_STYLES + WEATHER_NOW_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'screensaver', selector: { number: { min: 0, max: 120, step: 1, mode: 'box' } } },
        { name: 'screensaver_path', selector: { text: {} } },
        layoutField('clock', ['time', 'bar']),
        { name: 'outdoor_entity', selector: { entity: { filter: { domain: 'sensor', device_class: 'temperature' } } } },
        { name: 'season_entity', selector: { entity: { filter: [{ domain: 'input_select' }, { domain: 'select' }, { domain: 'sensor' }] } } },
        { name: 'weather_entity', selector: { entity: { filter: { domain: 'weather' } } } },
        { name: 'alert_entity', selector: { entity: { filter: [{ domain: 'sensor' }, { domain: 'binary_sensor' }] } } },
        { name: 'full_screen', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.clock.${schema.name}`) : undefined),
      computeHelper: (schema) => (schema.name ? lookup(null, `editor.clock.${schema.name}_help`) : undefined),
    };
  }

  static getStubConfig() {
    return {};
  }

  getCardSize() {
    return 1;
  }

  getGridOptions() {
    return { columns: 6, min_columns: 3 };
  }

  cardClasses() {
    return ['plain', this._config.layout === 'bar' ? 'fit' : ''];
  }

  watchedEntities() {
    const config = this._config;
    return config.layout === 'bar'
      ? [config.outdoor_entity, config.season_entity, config.weather_entity, config.alert_entity].filter(Boolean) : [];
  }

  // Today's lowest and highest temperatures, for the weather in the bar.
  syncData() {
    if (!this._hass || !this._config || !this.isConnected) return;
    this._feed = this._feed || new ForecastFeed(() => this._render());
    this._feed.sync(this._hass, this._config.layout === 'bar' ? this._config.weather_entity : '', ['daily']);
  }

  connectedCallback() {
    super.connectedCallback();
    if (!this._timer) this._timer = setInterval(() => this._tick(), 1000);
  }

  disconnectedCallback() {
    clearInterval(this._timer);
    this._timer = null;
    this._feed?.stop();
    fullScreen.close(this);
  }

  _tick() {
    if (!this._config || !this._hass) return;
    this._syncFullScreen();
    const texts = clockTexts(this._hass);
    for (const el of this.shadowRoot.querySelectorAll('[data-clock]')) {
      const text = texts[el.dataset.clock];
      if (el.textContent !== text) el.textContent = text;
    }
  }

  // `screensaver_users` names the users of the wall display.
  _onWallDisplay() {
    const users = this._config.screensaver_users;
    return !Array.isArray(users) || users.includes(this._hass.user?.id);
  }

  _hasScreensaver() {
    return toNumber(this._config.screensaver) > 0 && this._onWallDisplay();
  }

  // Never while the dashboard is being edited: the menus are needed there.
  _syncFullScreen() {
    const editing = this.preview || new URLSearchParams(window.location.search).get('edit') === '1';
    if (this._config.full_screen && this.isConnected && !editing && this._onWallDisplay()) fullScreen.open(this);
    else fullScreen.close(this);
  }

  // The weather in the bar opens the weather card of the page, if it can.
  expansion(entityId) {
    const { weather_entity: weather, alert_entity: alert } = this._config;
    if (!entityId || ![weather, alert].includes(entityId)) return null;
    const card = [...expanded.cards].find((item) => item instanceof BastideWeatherCard && item.isConnected && item._config.entity === weather);
    return card ? { card, view: {} } : null;
  }

  onLocal(action) {
    if (action === 'sleep') screensaver.open();
  }

  renderContent() {
    const hass = this._hass;
    const config = this._config;
    const { time, weekday, day } = clockTexts(hass);
    const active = this._hasScreensaver();
    this._syncFullScreen();
    // Not in the dashboard editor, where it would cover the settings.
    if (this.isConnected && !this.preview) {
      if (active) {
        screensaver.start(
          { ...this._config, screensaver: toNumber(this._config.screensaver) },
          this._hud ? themeVar(this, 'ha-font-family-heading') : '',
        );
      } else {
        screensaver.stop();
      }
    }
    const clock = active
      ? `<button type="button" class="clock" data-clock="time" data-local="sleep" title="${escapeHtml(this.t('clock.sleep'))}">${escapeHtml(time)}</button>`
      : `<div class="clock" data-clock="time">${escapeHtml(time)}</div>`;
    if (config.layout !== 'bar') return clock;

    const outdoorState = config.outdoor_entity ? hass.states[config.outdoor_entity] : undefined;
    const outdoor = entityNumber(hass, config.outdoor_entity);
    const unit = outdoorState?.attributes?.unit_of_measurement || hass.config?.unit_system?.temperature || '°C';
    const seasonState = config.season_entity ? hass.states[config.season_entity] : undefined;
    const outdoorHtml = outdoor === null
      ? ''
      : `<button type="button" class="bar-outdoor" data-entity="${escapeHtml(config.outdoor_entity)}">${escapeHtml(formatTemperature(hass, outdoor, unit, 1))}</button>`;
    const seasonHtml = isUsable(seasonState)
      ? `<button type="button" class="bar-season" data-entity="${escapeHtml(config.season_entity)}">${escapeHtml(formatState(hass, seasonState))}</button>`
      : '';
    const weatherHtml = config.weather_entity ? weatherNowHtml(this, {
      entityId: config.weather_entity,
      alertEntity: config.alert_entity,
      temperature: outdoor,
      today: comingDays(hass, this._feed?.daily || []).today,
    }) : '';
    const side = weatherHtml || (outdoorHtml || seasonHtml ? `
        <div class="bar-group">
          ${outdoorHtml}
          <div class="bar-lines bar-small">
            ${outdoorHtml ? `<span class="bar-soft">${escapeHtml(this.t('presence.outdoor'))}</span>` : ''}
            ${seasonHtml}
          </div>
        </div>` : '');
    return `
      <div class="bar${weatherHtml ? ' weather' : ''}">
        <div class="bar-group">
          ${clock}
          <div class="bar-lines"><span data-clock="weekday">${escapeHtml(weekday)}</span><span class="bar-soft" data-clock="day">${escapeHtml(day)}</span></div>
        </div>
        ${side}
      </div>`;
  }
}

/* ------------------------------------------------------------------------ */
/* 4m. Weather card                                                         */
/* ------------------------------------------------------------------------ */

const WEATHER_STYLES = `
  .header .alert { margin-left: auto; }
  .forecast {
    display: grid;
    grid-template-columns: repeat(${FORECAST_COLUMNS}, minmax(0, 1fr));
  }
  .forecast + .forecast {
    padding-top: 12px;
    border-top: 1px solid var(--divider-color);
  }
  .slot {
    min-width: 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    white-space: nowrap;
    font-size: 13px;
    line-height: 16px;
    color: var(--secondary-text-color);
    --mdc-icon-size: 26px;
  }
  .slot ha-icon { margin: 1px 0; color: var(--accent); }
  .slot-time { font-weight: 600; }
  .slot-time::first-letter { text-transform: uppercase; }
  .slot-temp {
    font-size: 17px;
    line-height: 21px;
    font-weight: 600;
    color: var(--primary-text-color);
  }
  .slot-note { min-height: 16px; }
  .slot-rain { color: var(--bc-blue); font-weight: 600; }
  ha-card.hud :is(.slot-time, .slot-temp, .slot-note) { font-family: var(--ha-font-family-heading, inherit); }
  ha-card.hud .slot-time { font-size: 14px; font-weight: 700; text-transform: uppercase; }
  ha-card.hud .slot-temp { font-size: 20px; font-style: italic; font-weight: 800; }
  ha-card.hud .slot-note { font-weight: 600; }

  /* Compact: the forecasts alone, as tall as their place in the dashboard. */
  ha-card.compact .content {
    padding: 9px 10px;
    justify-content: space-evenly;
    gap: 0;
  }
  ha-card.compact .forecast + .forecast { padding-top: 5px; }
`;

const EXPANDED_HOURS = 12;
const EXPANDED_DAYS = 7;

const WEATHER_EXPANDED_STYLES = `
  .sky { grid-template-columns: 208px minmax(0, 1fr); }
  .sky-now {
    min-width: 0;
    display: flex;
    flex-direction: column;
    justify-content: space-between;
    gap: 8px;
  }
  .sky-main {
    display: flex;
    align-items: center;
    gap: 10px;
    font-size: 52px;
    line-height: 70px;
    font-weight: 600;
    white-space: nowrap;
    --mdc-icon-size: 74px;
  }
  .sky-main ha-icon { flex-shrink: 0; color: var(--accent); }
  .sky-text { display: flex; flex-direction: column; font-size: 16px; line-height: 20px; color: var(--secondary-text-color); }
  .sky-condition { font-size: 22px; line-height: 28px; font-weight: 600; color: var(--primary-text-color); }
  .facts { display: flex; flex-direction: column; gap: 5px; }
  .fact {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px;
    padding-bottom: 3px;
    border-bottom: 1px solid var(--divider-color);
    font-size: 14px;
    line-height: 20px;
    color: var(--secondary-text-color);
  }
  .fact strong { font-size: 18px; font-weight: 600; white-space: nowrap; color: var(--primary-text-color); }
  .sky-next { min-width: 0; display: flex; flex-direction: column; justify-content: space-between; gap: 12px; }
  .hours-grid { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); text-align: center; white-space: nowrap; }
  .hour-top { display: flex; flex-direction: column; align-items: center; gap: 1px; --mdc-icon-size: 27px; }
  .hour-top ha-icon { color: var(--accent); }
  .hour-time { font-size: 13px; line-height: 17px; font-weight: 600; color: var(--secondary-text-color); }
  .hour-note { padding-top: 3px; font-size: 13px; line-height: 16px; color: var(--secondary-text-color); }
  .hour-note.wet { font-weight: 600; color: var(--bc-blue); }
  .hours-chart { position: relative; height: 104px; }
  .hours-chart svg { position: absolute; inset: 0; width: 100%; height: 100%; }
  .hours-chart rect { fill: var(--bc-blue); opacity: 0.35; }
  .hours-chart path {
    fill: none;
    stroke: var(--bc-yellow);
    stroke-width: 3px;
    stroke-linejoin: round;
    vector-effect: non-scaling-stroke;
  }
  .hours-chart span {
    position: absolute;
    transform: translate(-50%, -100%);
    padding-bottom: 5px;
    font-size: 15px;
    line-height: 18px;
    font-weight: 600;
  }
  .days-grid { display: grid; grid-template-columns: repeat(var(--n), minmax(0, 1fr)); gap: 7px; }
  .day-tile {
    box-sizing: border-box;
    min-height: 116px;
    padding: 6px 0;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: space-between;
    white-space: nowrap;
    border-radius: 10px;
    background: var(--bc-surface);
    --mdc-icon-size: 32px;
  }
  .day-tile ha-icon { color: var(--accent); }
  .day-name { font-size: 14px; line-height: 17px; font-weight: 600; }
  .day-name::first-letter { text-transform: uppercase; }
  .day-temp { font-size: 18px; line-height: 22px; font-weight: 600; }
  .day-temp small { font-size: 0.8em; font-weight: 400; color: var(--secondary-text-color); }
  .open-head .alert { flex: 0 1 auto; min-width: 0; margin: 0; font-size: 17px; line-height: 22px; white-space: normal; --mdc-icon-size: 20px; }
  .open-head .header { gap: 20px; }
  .open-head .alert ha-icon { flex-shrink: 0; }
  ha-card.hud :is(.sky-main, .sky-condition, .fact strong, .hour-time, .hour-note, .hours-chart span, .day-name, .day-temp) {
    font-family: var(--ha-font-family-heading, inherit);
  }
  ha-card.hud .sky-main { font-size: 66px; font-style: italic; font-weight: 800; }
  ha-card.hud .sky-condition { font-size: 25px; font-weight: 700; letter-spacing: 0.05em; text-transform: uppercase; }
  ha-card.hud .fact strong { font-size: 20px; font-style: italic; font-weight: 800; }
  ha-card.hud .hour-time { font-size: 14px; font-weight: 700; text-transform: uppercase; }
  ha-card.hud .hours-chart span { font-size: 17px; font-style: italic; font-weight: 800; }
  ha-card.hud .day-tile { border-radius: 0; }
  ha-card.hud .day-name { font-size: 15px; font-weight: 700; letter-spacing: 0.03em; text-transform: uppercase; }
  ha-card.hud .day-temp { font-size: 22px; font-style: italic; font-weight: 800; }
  ha-card.hud .day-temp small { font-weight: 700; }
  .expanded.narrow .hours { min-width: 560px; }
  .expanded.narrow .days-grid { min-width: 480px; }
`;

class BastideWeatherCard extends BastideCard {
  static get styles() {
    return WEATHER_NOW_STYLES + WEATHER_STYLES;
  }

  static get expandedStyles() {
    return WEATHER_EXPANDED_STYLES;
  }

  static getConfigForm() {
    return {
      schema: [
        { name: 'entity', selector: { entity: { filter: { domain: 'weather' } } } },
        { name: 'alert_entity', selector: { entity: { filter: [{ domain: 'sensor' }, { domain: 'binary_sensor' }] } } },
        { name: 'title', selector: { text: {} } },
        {
          name: 'color',
          selector: {
            select: {
              mode: 'dropdown',
              options: ACCENTS.map((value) => ({ value, label: lookup(null, `editor.colors.${value}`) || value })),
            },
          },
        },
        { name: 'compact', selector: { boolean: {} } },
        { name: 'expand', selector: { boolean: {} } },
      ],
      computeLabel: (schema) => (schema.name ? lookup(null, `editor.weather.${schema.name}`) : undefined),
      computeHelper: (schema) => (schema.name ? lookup(null, `editor.weather.${schema.name}_help`) : undefined),
    };
  }

  static getStubConfig(hass) {
    const entity = Object.keys(hass?.states || {}).find((id) => id.startsWith('weather.'));
    return entity ? { entity } : {};
  }

  edgeAccent() {
    return accentName(this._config?.color, 'blue');
  }

  cardClasses() {
    return this._config.compact ? ['fit', 'compact'] : [];
  }

  watchedEntities() {
    return [this._config.entity, this._config.alert_entity].filter(Boolean);
  }

  syncData() {
    if (!this._hass || !this._config || !this.isConnected) return;
    this._feed = this._feed || new ForecastFeed(() => this._render());
    this._feed.sync(this._hass, this._config.entity, ['hourly', 'daily']);
  }

  expansion() {
    return this._config.expand && this._config.entity ? { view: {} } : null;
  }

  expandsWhole() {
    return Boolean(this._config.expand && this._config.entity);
  }

  expandedContent() {
    const hass = this._hass;
    const { entity, title, alert_entity: alertEntity } = this._config;
    const stateObj = hass.states[entity];
    const accent = this.edgeAccent();
    const name = title || this.t('weather.title');
    const head = ui.header({ icon: 'mdi:weather-partly-cloudy', title: name, accent, extra: alertDetailsHtml(this, alertEntity) });
    if (!isUsable(stateObj)) return { title: name, head, body: `<div class="open-body">${ui.setup(this.t('weather.unavailable'))}</div>` };

    const a = stateObj.attributes || {};
    const hourly = this._feed?.hourly || [];
    const { today, next } = comingDays(hass, this._feed?.daily || [], EXPANDED_DAYS);
    const look = this._look(stateObj.state, Date.now());
    const speed = (value) => `${formatNumber(hass, Math.round(value), 0)} ${a.wind_speed_unit || ''}`.trim();
    const current = hourly.filter((hour) => Date.parse(hour.datetime) <= Date.now()).pop() || hourly[0];
    const facts = [
      ['wind_speed', a.wind_speed, speed],
      ['gusts', a.wind_gust_speed ?? current?.wind_gust_speed, speed],
      ['humidity', a.humidity, (value) => `${formatNumber(hass, Math.round(value), 0)} %`],
      ['pressure', a.pressure, (value) => `${formatNumber(hass, a.pressure_unit === 'inHg' ? value : Math.round(value))} ${a.pressure_unit || ''}`.trim()],
      ['rain_today', today?.precipitation, (value) => this._rain(value)],
    ].filter(([, value]) => toNumber(value) !== null)
      .map(([key, value, write]) => `<div class="fact"><span>${escapeHtml(this.t(`weather.${key}`))}</span><strong>${escapeHtml(write(toNumber(value)))}</strong></div>`);
    const range = toNumber(today?.temperature) !== null && toNumber(today?.templow) !== null
      ? `<span>${escapeHtml(this.t('weather.range_today', { low: wholeDegrees(hass, today.templow), high: wholeDegrees(hass, today.temperature) }))}</span>` : '';
    const degrees = toNumber(a.temperature);
    const body = `
      <div class="open-body sky">
        <div class="sky-now">
          <div class="sky-main accent-${look.accent}"><ha-icon icon="${look.icon}"></ha-icon><span>${degrees === null ? '–' : `${escapeHtml(formatNumber(hass, degrees))}°`}</span></div>
          <div class="sky-text"><span class="sky-condition">${escapeHtml(look.name)}</span>${range}</div>
          <div class="facts">${facts.join('')}</div>
        </div>
        <div class="sky-next">${this._hoursChartHtml(comingHours(hourly, EXPANDED_HOURS))}${this._dayTilesHtml(next)}</div>
      </div>`;
    return { title: name, head, body, accent };
  }

  _rain(value) {
    const unit = this._hass.states[this._config.entity]?.attributes?.precipitation_unit || 'mm';
    const rain = Number(value.toFixed(unit === 'in' ? 2 : 1));
    return `${formatNumber(this._hass, rain, Number.isInteger(rain) ? 0 : undefined)} ${unit}`;
  }

  // Rain that falls, or else the chance of it.
  _wetness(rain, chance) {
    if (rain !== null && Number(rain.toFixed(2)) > 0) return { wet: true, text: this._rain(rain) };
    if (rain === null && chance > 0) return { wet: true, text: `${formatNumber(this._hass, Math.round(chance), 0)} %` };
    return { wet: false, text: '' };
  }

  // The temperature as a curve, the rain as bars, one column every two hours.
  // The drawing is a 100 x 104 box stretched to the width of the panel.
  _hoursChartHtml(hours) {
    if (hours.length < 2) return '';
    const hass = this._hass;
    const unit = hass.states[this._config.entity]?.attributes?.precipitation_unit || 'mm';
    const temperatures = hours.map((hour) => toNumber(hour.temperature) ?? 0);
    const low = Math.min(...temperatures);
    const high = Math.max(...temperatures);
    const amount = (hour) => (hour.rain === null ? hour.chance : hour.rain);
    const most = Math.max(...hours.map(amount), hours[0].rain === null ? 100 : (unit === 'in' ? 0.1 : 3));
    const step = 100 / hours.length;
    const x = (index) => step * (index + 0.5);
    const y = (value) => 26 + ((high - value) / Math.max(high - low, 2)) * 46;
    const bars = hours.map((hour, i) => {
      if (!(amount(hour) > 0)) return '';
      const tall = Math.max((amount(hour) / most) * 56, 2);
      return `<rect x="${(x(i) - step / 4).toFixed(2)}" y="${(104 - tall).toFixed(1)}" width="${(step / 2).toFixed(2)}" height="${tall.toFixed(1)}"></rect>`;
    }).join('');
    const line = hours.map((_, i) => `${x(i).toFixed(2)} ${y(temperatures[i]).toFixed(1)}`).join(' L');
    const tops = hours.map((hour) => {
      const look = this._look(hour.condition, hour.time);
      return `<div class="hour-top accent-${look.accent}"><span class="hour-time">${escapeHtml(formatHome(hass, new Date(hour.time), { hour: 'numeric' }))}</span>
        <ha-icon icon="${look.icon}" title="${escapeHtml(look.name)}"></ha-icon></div>`;
    }).join('');
    const notes = hours.map((hour) => {
      const { wet, text } = this._wetness(hour.rain, hour.chance);
      return `<span class="hour-note${wet ? ' wet' : ''}">${escapeHtml(text || '–')}</span>`;
    }).join('');
    const labels = hours.map((hour, i) => `<span style="left: ${x(i).toFixed(2)}%; top: ${y(temperatures[i]).toFixed(1)}px">${escapeHtml(wholeDegrees(hass, hour.temperature))}</span>`).join('');
    return `
      <div class="side-scroll"><div class="hours" role="group" aria-label="${escapeHtml(this.t('weather.hours'))}" style="--n: ${hours.length}">
        <div class="hours-grid">${tops}</div>
        <div class="hours-chart"><svg aria-hidden="true" viewBox="0 0 100 104" preserveAspectRatio="none">${bars}<path d="M${line}"></path></svg>${labels}</div>
        <div class="hours-grid">${notes}</div>
      </div></div>`;
  }

  _dayTilesHtml(days) {
    if (!days.length) return '';
    const hass = this._hass;
    const tiles = days.map((day) => {
      const look = this._look(day.condition);
      const date = new Date(day.time);
      const rain = toNumber(day.precipitation);
      const { wet, text } = this._wetness(rain, toNumber(day.precipitation_probability) || 0);
      const low = toNumber(day.templow) === null ? '' : ` <small>${escapeHtml(wholeDegrees(hass, day.templow))}</small>`;
      return `
        <div class="day-tile accent-${look.accent}">
          <span class="day-name">${escapeHtml(`${formatHome(hass, date, { weekday: 'short' }).replace('.', '')} ${formatHome(hass, date, { day: 'numeric' })}`)}</span>
          <ha-icon icon="${look.icon}" title="${escapeHtml(look.name)}"></ha-icon>
          <span class="day-temp">${escapeHtml(wholeDegrees(hass, day.temperature))}${low}</span>
          <span class="hour-note${wet ? ' wet' : ''}">${escapeHtml(text || (rain === null ? '' : this.t('weather.dry')))}</span>
        </div>`;
    }).join('');
    return `<div class="side-scroll"><div class="days-grid" role="group" aria-label="${escapeHtml(this.t('weather.days'))}" style="--n: ${days.length}">${tiles}</div></div>`;
  }

  // The first column leaves when its hour comes.
  connectedCallback() {
    super.connectedCallback();
    if (!this._timer) {
      this._timer = setInterval(() => {
        if (Math.floor(Date.now() / HOUR_MS) !== this._hour) this._render();
      }, 20000);
    }
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    clearInterval(this._timer);
    this._timer = null;
    this._feed?.stop();
  }

  _slotHtml({ time, look, temp, note, rain = false }) {
    return `
      <div class="slot">
        <span class="slot-time">${escapeHtml(time)}</span>
        <span class="accent-${look.accent}"><ha-icon icon="${look.icon}" title="${escapeHtml(look.name)}"></ha-icon></span>
        <span class="slot-temp">${escapeHtml(temp)}</span>
        <span class="slot-note${rain ? ' slot-rain' : ''}">${escapeHtml(note)}</span>
      </div>`;
  }

  _look(condition, time) {
    return { ...conditionLook(this._hass, condition, time), name: lookup(this._hass, `weather.conditions.${condition}`) || condition || '' };
  }

  _hoursHtml() {
    const hass = this._hass;
    const unit = hass.states[this._config.entity]?.attributes?.precipitation_unit || 'mm';
    const digits = unit === 'in' ? 2 : 1;
    const slots = comingHours(this._feed?.hourly || []).map((hour) => {
      const rain = hour.rain === null ? 0 : Number(hour.rain.toFixed(digits));
      let note = rain > 0 ? `${formatNumber(hass, rain, digits)} ${unit}` : '';
      if (hour.rain === null && hour.chance > 0) note = `${formatNumber(hass, Math.round(hour.chance), 0)} %`;
      return this._slotHtml({
        time: formatHome(hass, new Date(hour.time), { hour: 'numeric' }),
        look: this._look(hour.condition, hour.time),
        temp: wholeDegrees(hass, hour.temperature),
        note,
        rain: true,
      });
    });
    return slots.length ? `<div class="forecast" role="group" aria-label="${escapeHtml(this.t('weather.hours'))}">${slots.join('')}</div>` : '';
  }

  _daysHtml(days) {
    const hass = this._hass;
    const slots = days.map((day) => this._slotHtml({
      time: formatHome(hass, new Date(day.time), { weekday: 'short' }).replace('.', ''),
      look: this._look(day.condition),
      temp: wholeDegrees(hass, day.temperature),
      note: toNumber(day.templow) === null ? '' : wholeDegrees(hass, day.templow),
    }));
    return slots.length ? `<div class="forecast" role="group" aria-label="${escapeHtml(this.t('weather.days'))}">${slots.join('')}</div>` : '';
  }

  renderContent() {
    const config = this._config;
    const hass = this._hass;
    this._hour = Math.floor(Date.now() / HOUR_MS);
    const accent = this.edgeAccent();
    const compact = Boolean(config.compact);
    const header = compact ? '' : ui.header({
      icon: 'mdi:weather-partly-cloudy',
      title: config.title || this.t('weather.title'),
      accent,
      extra: alertHtml(this, config.alert_entity),
    });
    if (!config.entity) return header + ui.setup(this.t('weather.setup'));
    const { today, next } = comingDays(hass, this._feed?.daily || []);
    const forecasts = this._hoursHtml() + this._daysHtml(next);
    if (compact) {
      return forecasts || (hass.states[config.entity] && isUsable(hass.states[config.entity]) ? '' : ui.setup(this.t('weather.unavailable')));
    }
    return header + weatherNowHtml(this, { entityId: config.entity, today, wind: true }) + forecasts;
  }
}

/* ------------------------------------------------------------------------ */
/* Registration                                                             */
/* ------------------------------------------------------------------------ */

const BASTIDE_CARDS = [
  {
    type: 'bastide-climate-card',
    element: BastideClimateCard,
    name: 'Bastide Climate',
    description: 'Which heat source is running and why in winter, the air conditioning in summer.',
  },
  {
    type: 'bastide-presence-card',
    element: BastidePresenceCard,
    name: 'Bastide Presence',
    description: 'The current presence mode in large type, one-tap mode buttons, outdoor temperature and season.',
  },
  {
    type: 'bastide-entities-card',
    element: BastideEntitiesCard,
    name: 'Bastide Entities',
    description: 'A titled list of devices with on/off switches.',
  },
  {
    type: 'bastide-agenda-card',
    element: BastideAgendaCard,
    name: 'Bastide Agenda',
    description: 'The next events of one or more calendars.',
  },
  {
    type: 'bastide-heating-card',
    element: BastideHeatingCard,
    name: 'Bastide Heating check',
    description: 'Checks the heating automation: outdoor temperature against the thresholds, heat source, rooms against their targets, and a log.',
  },
  {
    type: 'bastide-insulation-card',
    element: BastideInsulationCard,
    name: 'Bastide Insulation',
    description: 'How the home reacts to cold and heat: energy signature, time constants, overheating, with the methods and sources.',
  },
  {
    type: 'bastide-camera-card',
    element: BastideCameraCard,
    name: 'Bastide Camera',
    description: 'A camera image refreshed every few seconds, with a list of related devices.',
  },
  {
    type: 'bastide-nav-card',
    element: BastideNavCard,
    name: 'Bastide Navigation',
    description: 'Tabs to move between dashboard views, at the bottom of the screen on phones.',
  },
  {
    type: 'bastide-media-card',
    element: BastideMediaCard,
    name: 'Bastide Media',
    description: 'What a speaker is playing, with artwork, progress, playback and volume controls, and a switch between speakers.',
  },
  {
    type: 'bastide-layers-card',
    element: BastideLayersCard,
    name: 'Bastide Layers',
    description: 'Your smart home layer by layer, live: what each thing relies on, and what a failure would take down.',
  },
  {
    type: 'bastide-clock-card',
    element: BastideClockCard,
    name: 'Bastide Clock',
    description: 'The time, filling the screen of a wall display when nobody touches it.',
  },
  {
    type: 'bastide-weather-card',
    element: BastideWeatherCard,
    name: 'Bastide Weather',
    description: 'The weather now, the next hours with the rain, the next days, and weather alerts.',
  },
];

window.customCards = window.customCards || [];
for (const card of BASTIDE_CARDS) {
  if (customElements.get(card.type)) continue;
  customElements.define(card.type, card.element);
  window.customCards.push({
    type: card.type,
    name: card.name,
    description: card.description,
    preview: true,
    documentationURL: BASTIDE_REPO,
  });
}

console.info(
  `%c BASTIDE CARDS %c ${BASTIDE_VERSION} `,
  'color: #fff; background: #8a5a14; font-weight: 700; border-radius: 3px 0 0 3px',
  'color: #8a5a14; background: #f3ebe0; border-radius: 0 3px 3px 0',
);
