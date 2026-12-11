// ---------------------------------------------------------------- the words on screen in Arabic or in English
// The interface strings are keyed by their original text and translated here; every other module passes visible text through I18N.t.
// The selected language comes from ?lang=ar|en, then the player's saved pick, and otherwise defaults to Arabic.
const I18N = (() => {
  const EN = {
    /*native{*/
    'i18n_body_controls_on': 'Body controls on', 'i18n_body_controls_off': 'Body controls off',
    'i18n_press_a_to_start': 'Press A to start', 'i18n_left_stick_to_steer_and_shift_weight': 'Left stick to steer and shift weight',
    'i18n_look_to_frame_move_with_left_stick': 'Look to frame · Move with left stick',
    'i18n_x_take_photo_b_resume_skiing': 'X: take photo · B: resume skiing',
    'i18n_saving': 'Saving…', 'i18n_allow_adding_photos_in_settings': 'Allow adding photos in Settings',
    'i18n_left_stick_move_right_stick_look_x_take_ph': 'Left stick: move · Right stick: look · X: take photo · B: return',
    'i18n_hold_a_to_charge_release_to_jump_rt_to_tuc': 'Hold A to charge, release to jump · RT to tuck',
    'i18n_y_to_recenter_menu_to_leave': 'Y to recenter · Menu to leave',
    'i18n_stick_steer_a_jump_rt_tuck_menu_exit': 'Stick: steer · A: jump · RT: tuck · Menu: exit',
    'i18n_choose_immersive_or_press_y_a_start_jump_r': 'Choose Immersive or press Y · A: start / jump · RT: tuck',
    'i18n_drag_sideways_to_turn_down_to_carve_up_to_': 'Drag sideways to turn, down to carve, up to slow',
    'i18n_use_the_lower_buttons_to_jump_or_tuck': 'Use the lower buttons to jump or tuck',
    /*}native*/
    // ---- title and loading
    'i18n_one_skier_one_mountain_all_the_way_down': 'One skier, one mountain, all the way down',
    'i18n_immersive': 'Immersive', 'i18n_pinch_to_start': 'Pinch to start', 'i18n_lean_your_head_to_turn_head_back_in_a_turn': 'Lean your head to turn · head back in a turn to carve tighter, forward to skid and slow',
    'i18n_right_pinch_held_tuck_left_pinch_held_load': 'Right pinch held: tuck · Left pinch held: load a jump, let go to fly', 'i18n_press_the_digital_crown_to_leave': 'Press the Digital Crown to leave',
    'i18n_start': 'Start', 'i18n_free_ski': 'Free ski', 'i18n_challenge': 'Challenge', 'i18n_scene': 'Scene', 'i18n_views': 'Views', 'i18n_ski_together': 'Ski together', 'i18n_controls': 'Controls', 'i18n_enter': 'Enter', 'i18n_mute': 'Mute', 'i18n_full_screen': 'Full screen', 'i18n_exit_full_screen': 'Exit full screen',
    'i18n_every_picture_and_every_sound_is_made_live': 'Every picture and every sound is made live by code: not one texture, not one recording. Best with headphones.',
    'i18n_every_picture_and_every_sound_is_made_live_2': 'Every picture and every sound is made live by code. Best with headphones.',
    'i18n_or_a_d_to_turn_space_to_jump_or_s_to_tuck': '← → or A D to turn · Space to jump · ↓ or S to tuck',
    'i18n_hold_and_drag_left_or_right_to_turn': 'Hold and drag left or right to turn',
    'i18n_tilt_the_phone_or_hold_and_drag_to_turn': 'Tilt the phone, or hold and drag, to turn',
    'i18n_jump_and_tuck_at_bottom_right': 'Jump and Tuck at bottom right',
    'i18n_tilt_the_phone_to_turn_or_hold_and_drag': 'Tilt the phone to turn, or hold and drag',
    'i18n_waking': 'waking', 'i18n_grinding_snow': 'grinding snow', 'i18n_far_ranges_and_the_city': 'far ranges and the city', 'i18n_raising_the_sky': 'raising the sky', 'i18n_deer_in_the_woods': 'deer in the woods',
    'i18n_planting_trees': 'planting trees', 'i18n_lighting_the_nebula': 'lighting the nebula', 'i18n_tuning': 'tuning', 'i18n_setting_the_light': 'setting the light', 'i18n_laying_the_snow': 'laying the snow', 'i18n_first_light': 'first light', 'i18n_start_up': 'Start-up', 'i18n_sound': 'sound',
    'i18n_this_browser_does_not_support_webgl2_so_th': 'This browser does not support WebGL2, so the picture cannot start.',
    // ---- in a run
    'i18n_drop_m': 'DROP M', 'i18n_drop': 'DROP', 'i18n_distance_m': 'DISTANCE M', 'i18n_distance_km': 'DISTANCE KM', 'i18n_top_km_h': 'TOP KM/H', 'i18n_air_m': 'AIR M', 'i18n_air': 'AIR ',
    'i18n_sunrise': 'Sunrise', 'i18n_sunset': 'Sunset', 'i18n_tuck': 'Tuck', 'i18n_jump': 'Jump', 'i18n_menu': 'Menu', 'i18n_sound_on_or_off': 'Sound on or off', 'i18n_paused': 'Paused',
    'i18n_tilt_the_phone_like_a_steering_wheel': 'Tilt the phone like a steering wheel',
    'i18n_push_the_left_thumb_across_or_tilt_the_pho': 'Push the left thumb across, or tilt the phone, to turn; in a turn push up (Fore) to skid and slow, down (Aft) to carve tighter',
    'i18n_push_the_left_thumb_across_to_turn_in_a_tu': 'Push the left thumb across to turn; in a turn push up (Fore) to skid and slow, down (Aft) to carve tighter',
    'i18n_left_thumb_up_fore_skid_and_slow_in_a_turn': 'Left thumb up, Fore: skid and slow in a turn · down, Aft: carve tighter',
    'i18n_left_thumb_across': 'Left thumb across', 'i18n_turn_hold_anywhere_on_the_screen_the_furth': 'Turn. Hold anywhere on the screen; the further you push, the harder the turn',
    'i18n_left_thumb_up': 'Left thumb up', 'i18n_fore_in_a_turn_the_tails_swing_out_and_ski': 'Fore: in a turn the tails swing out and skid, to slow down',
    'i18n_left_thumb_down': 'Left thumb down', 'i18n_aft_in_a_turn_the_edges_bite_a_tighter_fir': 'Aft: in a turn the edges bite, a tighter, firmer turn',
    'i18n_diagonally': 'Diagonally', 'i18n_turn_and_fore_aft_together': 'Turn and Fore / Aft together',
    'i18n_tip_it_like_a_steering_wheel_to_turn_too_t': 'Tip it like a steering wheel to turn too, together with the left thumb',
    'i18n_skid_slow': 'skid, slow', 'i18n_carve_tight': 'carve tight', 'i18n_fore': 'Fore', 'i18n_aft': 'Aft', 'i18n_tilt_the_phone': 'Tilt the phone',
    'i18n_link_your_turns_throw_up_the_snow': 'Link your turns, throw up the snow', 'i18n_hold_jump_to_load_up_let_go_to_fly': 'Hold Jump to load up, let go to fly',
    'i18n_to_turn_in_a_turn_to_carve_tighter_to_skid': '← → to turn · ↓ in a turn to carve tighter · ↑ to skid and slow · Space to jump · Shift to tuck',
    'i18n_hold_and_drag_across_to_turn_down_in_a_tur': 'Hold and drag: across to turn, down in a turn to carve tighter, up to skid and slow',
    'i18n_hold_in_a_turn_to_carve_tighter_to_skid_an': 'Hold ↓ in a turn to carve tighter · ↑ to skid and slow · Space to jump',
    'i18n_drive_the_edges_held_in_a_turn_you_go_lowe': 'Drive the edges: held in a turn you go lower and tip the skis up further, so the turn is tighter and holds better; held running straight you sit back over the tails',
    'i18n_weight_on_the_tips_the_tips_dig_in_and_the': 'Weight on the tips: the tips dig in and the tails skid out, to slow you down',
    'i18n_drag_up_down': 'Drag up / down', 'i18n_down_in_a_turn_carves_tighter_up_skids_to_': 'Down in a turn carves tighter, up skids to slow you', 'i18n_fore_aft': 'Fore / aft',
    'i18n_space_to_jump_hold_to_load_up_to_tuck': 'Space to jump (hold to load up) · ↓ to tuck', 'i18n_or_a_d_to_turn': '← →  or  A D  to turn',
    'i18n_the_picture_was_lost': 'THE PICTURE WAS LOST', 'i18n_tap_to_ski_again': 'Tap to ski again',
     
    'i18n_easy': 'Easy', 'i18n_standard': 'Standard', 'i18n_hard': 'Hard', 'i18n_downhill_line': 'Downhill line', 'i18n_backcountry_line': 'Backcountry line',
    'i18n_down_the_main_run_top_to_bottom': 'Down the main run, top to bottom', 'i18n_through_the_trees_and_side_trails_top_to_b': 'Through the trees and side trails, top to bottom',
    'i18n_replay': 'Replay', 'i18n_last_replay': 'Last replay', 'i18n_route_card': 'Route card', 'i18n_leave_replay': 'Leave replay', 'i18n_play_pause': 'Play / pause', 'i18n_from_the_start': 'From the start',
    'i18n_hide': 'Hide', 'i18n_more': 'More', 'i18n_side': 'Side', 'i18n_orbit': 'Orbit', 'i18n_broadcast': 'Broadcast', 'i18n_finish': 'Finish',
    'i18n_rings': 'Rings', 'i18n_bonus': 'bonus', 'i18n_penalty': 'penalty', 'i18n_s': ' s', 'i18n_time': 'Time', 'i18n_ring_bonus': 'Ring bonus', 'i18n_top': 'Top',
    'i18n_top_km_h_2': 'Top km/h', 'i18n_distance_km_2': 'Distance km', 'i18n_drop_m_2': 'Drop m', 'i18n_air_s': 'Air s', 'i18n_air_2': 'Air', 'i18n_line_width_speed_km_h': 'Line width = speed km/h',
    'i18n_missed_rings': 'Missed rings', 'i18n_fastest_stage': 'Fastest stage', 'i18n_speed_along_the_run': 'Speed along the run',
    'i18n_drawing_your_line': 'Drawing your line…', 'i18n_take_a_screenshot_or_save_it_and_send_it_t': 'Take a screenshot or save it, and send it to a friend', 'i18n_this_card_could_not_be_drawn': 'This card could not be drawn',
    'i18n_saving_is_not_possible_here_take_a_screens': 'Saving is not possible here: take a screenshot instead', 'i18n_save_image': 'Save image', 'i18n_close': 'Close',
    // ---- the runs (Course: SEG_NAMES), the hours, the weather, the views, the animals
    'Chréa Bowl': 'Chréa Bowl', 'Tikjda Steeps': 'Tikjda Steeps', 'Djurdjura Forest': 'Djurdjura Forest', 'Tala Guilef Rollers': 'Tala Guilef Rollers', 'Theniet el Had Gully': 'Theniet el Had Gully', 'Aurès Jump Line': 'Aurès Jump Line', 'Kabylie Powder': 'Kabylie Powder', 'Tikjda Ridge': 'Tikjda Ridge', 'Atlas Moguls': 'Atlas Moguls', 'Chréa Forest Trail': 'Chréa Forest Trail',
    'i18n_auto': 'Auto', 'i18n_day': 'Day', 'i18n_golden_hour': 'Golden hour', 'i18n_dusk': 'Dusk', 'i18n_night': 'Night', 'i18n_dawn': 'Dawn',
    'i18n_clear': 'Clear', 'i18n_light_snow': 'Light snow', 'i18n_snow': 'Snow', 'i18n_heavy_snow': 'Heavy snow', 'i18n_thundersnow': 'Thundersnow',
    'i18n_morning': 'Morning', 'i18n_midday': 'Midday', 'i18n_afternoon': 'Afternoon', 'i18n_held': 'Held',
    'i18n_chase': 'Chase', 'i18n_first_person': 'First person', 'i18n_ski_tips': 'Ski tips', 'i18n_low': 'Low', 'i18n_overhead': 'Overhead', 'i18n_left_side': 'Left side', 'i18n_right_side': 'Right side', 'i18n_front': 'Front', 'i18n_telephoto': 'Telephoto',
    'i18n_deer': 'Deer', 'i18n_snow_hare': 'Snow hare', 'i18n_fox': 'Fox', 'i18n_ibex': 'Ibex', 'i18n_golden_eagle': 'Golden eagle', 'i18n_animal': 'Animal', 'i18n_airliner': 'Airliner',
    // ---- what a key changed, said for a moment
    'i18n_time_2': 'Time', 'i18n_weather': 'Weather', 'i18n_runs': 'Runs', 'i18n_mountain': 'Mountain', 'i18n_encounters': 'Encounters',
    'i18n_time_3': 'TIME', 'i18n_time_lapse': 'TIME-LAPSE', 'i18n_normal': 'Normal', 'i18n_time_lapse_2': 'Time-lapse', 'i18n_weather_2': 'WEATHER', 'i18n_run': 'RUN', 'i18n_mountain_2': 'MOUNTAIN', 'i18n_encounter': 'ENCOUNTER', 'i18n_view': 'VIEW',
    'i18n_airliner_still_up_there': 'Airliner · still up there', 'i18n_airliner_look_up_to_the_left': 'Airliner · look up to the left', 'i18n_airliner_look_up_to_the_right': 'Airliner · look up to the right',
    // ---- the menu
    'i18n_paused_2': 'PAUSED', 'i18n_menu_2': 'MENU', 'i18n_ski_on': 'Ski on',
     
    'i18n_photo': 'Photo', 'i18n_photo_2': 'PHOTO', 'i18n_back': 'Back', 'i18n_reset': 'Reset', 'i18n_hide_text': 'Hide text', 'i18n_up': 'Up', 'i18n_down': 'Down',
    'i18n_photo_in_the_pause_menu_time_stops_the_int': 'Photo, in the pause menu: time stops, the interface goes away, move the lens anywhere and press the shutter to save the picture.',
    'i18n_save': 'Save', 'i18n_keep_shooting': 'Keep shooting', 'i18n_or_press_and_hold_the_picture_to_save_it': 'Or press and hold the picture to save it',
    'i18n_saved': 'Saved', 'i18n_could_not_take_the_picture': 'Could not take the picture',
    'i18n_drag_on_the_right_to_look_stick_on_the_lef': 'Drag on the right to look · stick on the left to move · pinch to zoom',
    'i18n_drag_to_look_wasd_to_move_q_e_down_up_whee': 'Drag to look · WASD to move · Q E down / up · wheel to zoom · Z C tilt · R reset · H hide text',
    'i18n_time_weather': 'Time & weather', 'i18n_new_mountain': 'New mountain', 'i18n_controls_2': 'Controls', 'i18n_settings': 'Settings', 'i18n_back_to_the_top': 'Back to the top', 'i18n_versions': 'Versions',
    'i18n_share': 'Share', 'i18n_share_2': 'SHARE', 'i18n_post_a_note': 'Post a note', 'i18n_save_to_photos': 'Save to photos', 'i18n_follow_the_author': 'Follow the author', 'i18n_following_the_author': 'Following the author',
    'i18n_saved_to_photos': 'Saved to photos', 'i18n_could_not_save_to_photos': 'Could not save to photos', 'i18n_could_not_open_the_note_editor': 'Could not open the note editor',
    'i18n_following_thank_you': 'Following. Thank you', 'i18n_no_more_follow_prompts_today': 'No more follow prompts today', 'i18n_taking_the_picture': 'Taking the picture…',
    'i18n_takes_the_picture_as_it_is_now_into_a_new_': 'Takes the picture as it is now into a new note, with your speed, drop and this mountain in the text. You can change all of it before posting.',
    'i18n_if_you_like_this_mountain_follow_the_perso': 'If you like this mountain, follow the person who made it: new versions are posted there first.',
    'i18n_leaderboard': 'Leaderboard', 'i18n_leaderboard_2': 'LEADERBOARD', 'i18n_top_speed': 'Top speed', 'i18n_longest_flight': 'Longest flight', 'i18n_time_skied': 'Time skied', 'i18n_today': 'Today', 'i18n_this_week': 'This week', 'i18n_all_time': 'All time',
    'i18n_me': 'Me', 'i18n_a_skier': 'A skier', 'i18n_loading': 'Loading…', 'i18n_no_score_yet_ski_a_run_and_you_are_on_it': 'No score yet: ski a run and you are on it', 'i18n_nobody_on_the_board_yet_today': 'Nobody on the board yet today',
    'i18n_nobody_on_the_board_yet': 'Nobody on the board yet', 'i18n_the_board_is_getting_ready_look_again_soon': 'The board is getting ready, look again soon', 'i18n_the_board_cannot_be_read_right_now_look_ag': 'The board cannot be read right now, look again soon',
    'i18n_today_and_this_week_start_again_on_beijing': 'Today and this week start again on Beijing time; all time is kept. Each skier keeps only their best.', 'i18n_today_2': 'Today',
    'i18n_time_4': 'TIME', 'i18n_weather_3': 'WEATHER', 'i18n_view_2': 'VIEW', 'i18n_run_2': 'RUN', 'i18n_encounter_2': 'ENCOUNTER', 'i18n_mountain_3': 'MOUNTAIN',
    'i18n_controls_3': 'CONTROLS', 'i18n_settings_2': 'SETTINGS', 'i18n_versions_2': 'VERSIONS',
    'i18n_a_pick_shows_at_once_in_the_picture_behind': 'A pick shows at once in the picture behind. Auto lets the day go on by itself; the amber dot marks the hour it has reached.',
    'i18n_while_skiing_v_steps_through_them_and_shif': 'While skiing, V steps through them and Shift+V steps back; right-drag or I J K L to look around.',
    'i18n_while_skiing_tap_the_camera_button_above_j': 'While skiing, tap the camera button above Jump to step through them; drag with two fingers to look around.',
    'i18n_pick_a_kind_of_terrain_to_go_to_the_neares': 'Pick a kind of terrain to go to the nearest stretch of it ahead; the lit one is where you are now.',
    'i18n_a_pick_takes_you_back_to_skiing_the_animal': 'A pick takes you back to skiing: the animal turns up a little way ahead, the airliner passes overhead.',
    'i18n_every_mountain_grows_from_a_number_send_so': 'Every mountain grows from a number. Send someone the #seed-number in the address bar and they get the same mountain. Today\'s mountain is one a day, the same for everyone, and changes at midnight Beijing time; ski its first three stretches in one go from the top and your time is kept.',
    'Chréa': 'Chréa', 'Tikjda': 'Tikjda', 'Tassili n’Ajjer': 'Tassili n’Ajjer', 'i18n_mountains': 'Mountains', 'i18n_grand_crest_vista': 'Grand Crest vista', 'i18n_3d_procedural': '3D procedural', 'i18n_2_5d_depth_parallax': '2.5D depth parallax', 'i18n_panorama_painting': 'Panorama painting', 'i18n_mountains_skied': 'Mountains skied', 'i18n_skied': 'SKIED',
    'i18n_pick_a_mountain_to_go_there_each_one_keeps': 'Pick a mountain to go there. Each one keeps your bests, on this device.',
    'i18n_not_yet': 'Not yet', 'i18n_today_s_mountain': 'Today\'s mountain', 'i18n_today_s_mountain_2': 'TODAY\'S MOUNTAIN', 'i18n_farthest': 'Farthest', 'i18n_your_best_here_today': 'Your best here today: ', 'i18n_not_skied_here_yet_today': 'Not skied here yet today', 'i18n_today_s_mountain_average_speed_over_its_fi': 'Today\'s mountain: average speed over its first three stretches, skied in one go from the top. The mountain changes at midnight Beijing time. Each skier keeps only their best.', 'i18n_first_three': 'First three', 'i18n_time_skied_is_all_time_only_and_keeps_addi': 'Time skied is all time only, and keeps adding up.', 'i18n_air_3': 'Air', 'i18n_today_s_mountain_first_three': 'TODAY\'S MOUNTAIN · FIRST THREE', 'i18n_today_s_mountain_average_speed': 'Today\'s mountain · average speed',
    'i18n_turn_hold_longer_to_carve': 'Turn (hold longer to carve)', 'i18n_space': 'Space', 'i18n_jump_hold_to_load_up': 'Jump, hold to load up', 'i18n_tuck_for_speed_pole_when_slow': 'Tuck for speed, pole when slow',
    'i18n_right_drag_i_j_k_l': 'Right-drag　I J K L', 'i18n_look_around': 'Look around', 'i18n_time_weather_2': 'Time · weather', 'i18n_next_run': 'Next run', 'i18n_animal_airliner': 'Animal · airliner',
    'i18n_mute_full_screen': 'Mute · full screen', 'i18n_menu_this_page': 'Menu · this page', 'i18n_menu_this_page_versions': 'Menu · this page · versions',
    'i18n_random_weather': 'Random weather', 'i18n_shortest': 'Shortest', 'i18n_longest': 'Longest', 'i18n_fade': 'Fade', 'i18n_seed': 'Seed', 'i18n_never_twice_in_a_row': 'Never twice in a row', 'i18n_s_2': 's',
    'i18n_the_opening_spell_is_light_snow_after_that': 'The opening spell is light snow; after that these numbers take over. Change one and this moment is worked out again.',
    'i18n_hold_drag': 'Hold & drag', 'i18n_drag_left_or_right_to_turn_past_the_mark_t': 'Drag left or right to turn, past the mark to carve', 'i18n_hold_to_load_up_let_go_to_fly': 'Hold to load up, let go to fly',
    'i18n_hold_to_tuck_poles_by_itself_when_slow': 'Hold to tuck; poles by itself when slow', 'i18n_camera': 'Camera', 'i18n_two_finger_drag': 'Two-finger drag', 'i18n_shift_the_letter_steps_back': 'Shift + the letter steps back.',
    'i18n_sound_on': 'Sound on', 'i18n_sound_off': 'Sound off', 'i18n_quality_auto': 'Quality: auto', 'i18n_quality_high': 'Quality: high', 'i18n_quality_balanced': 'Quality: balanced', 'i18n_quality_smooth': 'Quality: smooth', 'i18n_language': 'Language',
    'i18n_for_review_not_part_of_the_game_the_dot_ma': 'For review, not part of the game · the dot marks the recommended version', 'i18n_reset_to_recommended': 'Reset to recommended', 'i18n_recommended': 'Recommended',
    // ---- the versions page (Variants: the rows' names and their versions, as each module registers them)
    'i18n_camera_2': 'Camera', 'i18n_skier_motion': 'Skier & motion', 'i18n_skier_motion_16_nov_review': 'Skier motion (16 Nov review)', 'i18n_picture': 'Picture', 'i18n_snow_2': 'Snow', 'i18n_scene_weather': 'Scene & weather', 'i18n_feel': 'Feel', 'i18n_new': 'New',
    'i18n_equipment': 'Equipment', 'i18n_skis': 'Skis', 'i18n_snowboard': 'Snowboard', 'i18n_ring_challenge': 'Ring challenge', 'i18n_ring_difficulty': 'Ring difficulty',
    'i18n_chase_camera': 'Chase camera', 'i18n_camera_in_trees': 'Camera in trees', 'i18n_through_the_trees': 'Through the trees', 'i18n_woods_flicker': 'Woods flicker', 'i18n_camera_per_run': 'Camera per run', 'i18n_ski_tips_camera': 'Ski-tips camera', 'i18n_hands_in_a_tuck': 'Hands in a tuck', 'i18n_corner_blur': 'Corner blur',
    'i18n_snow_chatter': 'Snow chatter', 'i18n_wind_buffet': 'Wind buffet', 'i18n_skier_model': 'Skier model', 'i18n_clothing': 'Clothing', 'i18n_pole_carry': 'Pole carry', 'i18n_skier_motion_2': 'Skier motion', 'i18n_motion_timing': 'Motion · timing', 'i18n_edge_timing': 'Edge timing', 'i18n_motion_poles': 'Motion · poles', 'i18n_motion_head_and_trunk': 'Motion · head and trunk', 'i18n_motion_take_off_and_landing': 'Motion · take-off and landing', 'i18n_jump_charge_ring_keyboard': 'Jump charge ring (keyboard)', 'i18n_hidden': 'Hidden', 'i18n_shown': 'Shown',
    'i18n_lens_ghosts': 'Lens ghosts', 'i18n_highlights': 'Highlights', 'i18n_spray_at_night': 'Spray at night', 'i18n_night_sky_colour': 'Night sky colour', 'i18n_small_clouds': 'Small clouds',
    'i18n_spray_height': 'Spray height', 'i18n_sparkle': 'Sparkle', 'i18n_snow_clumps': 'Snow clumps', 'i18n_snow_on_the_lens': 'Snow on the lens', 'i18n_powder_depth': 'Powder depth', 'i18n_blowing_snow': 'Blowing snow',
    'i18n_rock_walls': 'Rock walls', 'i18n_moon_at_night': 'Moon at night', 'i18n_aurora': 'Aurora', 'i18n_takes_turns_with_nebula': 'Takes turns with nebula', 'i18n_random': 'Random', 'i18n_heavy_snow_style': 'Heavy snow style', 'i18n_ridge_trees': 'Ridge trees', 'i18n_jump_flags': 'Jump flags', 'i18n_ski_sink': 'Ski sink', 'i18n_wind_sound': 'Wind sound',
    'i18n_keyboard_turns': 'Keyboard turns',
    'i18n_current': 'Current', 'i18n_corrected': 'Corrected', 'i18n_body_first': 'Body first', 'i18n_with_the_body': 'With the body', 'i18n_original': 'Original', 'i18n_as_was': 'As was', 'i18n_new_2': 'New', 'i18n_low_2': 'Low', 'i18n_middle': 'Middle', 'i18n_closer': 'Closer', 'i18n_fade_trees': 'Fade trees', 'i18n_trees_fade_out': 'Trees fade out', 'i18n_trees_stay': 'Trees stay', 'i18n_original_grain_every_frame': 'Original (grain every frame)', 'i18n_steady': 'Steady',
    'i18n_fixed': 'Fixed', 'i18n_big': 'Big', 'i18n_subtle': 'Subtle', 'i18n_on_the_ski': 'On the ski', 'i18n_thigh': 'Thigh', 'i18n_helmet': 'Helmet', 'i18n_low_3': 'Low', 'i18n_in_front': 'In front',
    'i18n_none': 'None', 'i18n_light': 'Light', 'i18n_strong': 'Strong', 'i18n_off': 'Off', 'i18n_on': 'On', 'i18n_on_2': 'On', 'i18n_stronger': 'Stronger', 'i18n_none_2': 'None', 'i18n_realistic': 'Realistic', 'i18n_more_2': 'More', 'i18n_even_more': 'Even more',
    'i18n_no_swarms': 'No swarms', 'i18n_droplets': 'Droplets', 'i18n_blown_off': 'Blown off', 'i18n_melts': 'Melts', 'i18n_smooth': 'Smooth', 'i18n_natural': 'Natural', 'i18n_thick': 'Thick',
    'i18n_hands_forward': 'Hands forward', 'i18n_looser': 'Looser', 'i18n_roll_to_white': 'Roll to white', 'i18n_headlamp_blue': 'Headlamp blue', 'i18n_moonlit': 'Moonlit', 'i18n_toned': 'Toned', 'i18n_more_toned': 'More toned',
    'i18n_broken': 'Broken', 'i18n_none_3': 'None', 'i18n_tall': 'Tall', 'i18n_by_the_snow': 'By the snow', 'i18n_on_top': 'On top', 'i18n_boot_deep': 'Boot deep', 'i18n_knee_deep': 'Knee deep',
    'i18n_patches': 'Patches', 'i18n_bands': 'Bands', 'i18n_rocky': 'Rocky', 'i18n_crescent': 'Crescent', 'i18n_gibbous': 'Gibbous', 'i18n_showers': 'Showers', 'i18n_blizzard': 'Blizzard', 'i18n_flag_spruce': 'Flag spruce',
    'i18n_wide_flags': 'Wide flags', 'i18n_feather_flags': 'Feather flags', 'i18n_shallow': 'Shallow', 'i18n_medium': 'Medium', 'i18n_deep': 'Deep', 'i18n_louder': 'Louder', 'i18n_loudest': 'Loudest',
    'i18n_skid_after_s': 'Skid after ½ s', 'i18n_skid_after_2_s': 'Skid after 2 s', 'i18n_side_on_only': 'Side-on only',
    'i18n_ski_feel': 'Ski feel',
    'i18n_edge_bite': 'Edge bite', 'i18n_by_the_snow_2': 'By the snow', 'i18n_twice_the_delay': 'Twice the delay',
  };
  const AR = {
    'i18n_one_skier_one_mountain_all_the_way_down': 'متزلج واحد، جبل واحد، ومغامرة لا تنتهي',
    'One robot. One mountain. One adventure.': 'روبوت واحد. جبل واحد. ومغامرة واحدة.',
    'made by': 'من تصميم', 'Waking': 'جارٍ التشغيل', 'START FREE SKI': 'ابدأ التزلج الحر',
    'SCORE': 'النقاط', 'CRYSTALS': 'البلورات', 'Hold and drag left or right to turn': 'اسحب يمينًا أو يسارًا للانعطاف',
    'The mountain and skiing sounds are generated live.': 'تُنشأ أصوات الجبل والتزلج مباشرةً.',
    'PAUSED': 'متوقف مؤقتًا', 'TODAY\'S MOUNTAIN · ': 'جبل اليوم · ',
    'DAY ': 'اليوم ', 'TODAY\'S MOUNTAIN': 'جبل اليوم',
    'i18n_immersive': 'وضع الانغماس', 'i18n_pinch_to_start': 'اضغط بأصابعك للانطلاق', 'i18n_start': 'انطلق',
    'i18n_free_ski': 'تزلج حر', 'i18n_challenge': 'التحدي', 'i18n_scene': 'المشهد', 'i18n_views': 'زاوية الرؤية',
    'i18n_ski_together': 'تزلج مع الآخرين', 'i18n_controls': 'طريقة اللعب', 'i18n_settings': 'الإعدادات',
    'i18n_enter': 'إدخال', 'i18n_mute': 'كتم الصوت', 'i18n_full_screen': 'ملء الشاشة', 'i18n_exit_full_screen': 'إنهاء ملء الشاشة',
    'i18n_every_picture_and_every_sound_is_made_live': 'تُنشأ الصور والأصوات مباشرةً بالبرمجة. استمتع أكثر باستخدام سماعات الرأس.',
    'i18n_every_picture_and_every_sound_is_made_live_2': 'تُنشأ الصور والأصوات مباشرةً بالبرمجة. استمتع أكثر باستخدام سماعات الرأس.',
    'i18n_or_a_d_to_turn_space_to_jump_or_s_to_tuck': '← → أو A D للانعطاف · المسافة للقفز · ↓ أو S للتسارع',
    'i18n_hold_and_drag_left_or_right_to_turn': 'اسحب يمينًا أو يسارًا للانعطاف',
    'i18n_tilt_the_phone_or_hold_and_drag_to_turn': 'أمِل الهاتف أو اسحب يمينًا ويسارًا للانعطاف',
    'i18n_jump_and_tuck_at_bottom_right': 'القفز والتسارع أسفل اليمين',
    'i18n_tilt_the_phone_to_turn_or_hold_and_drag': 'أمِل الهاتف أو اسحب يمينًا ويسارًا للانعطاف',
    'i18n_waking': 'بدء التشغيل', 'i18n_grinding_snow': 'تهيئة الثلج', 'i18n_far_ranges_and_the_city': 'الجبال البعيدة والمدينة',
    'i18n_raising_the_sky': 'تهيئة السماء', 'i18n_deer_in_the_woods': 'حيوانات في الغابة', 'i18n_planting_trees': 'تهيئة الأشجار',
    'i18n_lighting_the_nebula': 'إضاءة السديم', 'i18n_tuning': 'تهيئة الصوت', 'i18n_setting_the_light': 'تهيئة الإضاءة',
    'i18n_laying_the_snow': 'تهيئة الثلج', 'i18n_first_light': 'أول ضوء', 'i18n_start_up': 'وقت بدء التشغيل',
    'i18n_sound': 'الصوت', 'i18n_this_browser_does_not_support_webgl2_so_th': 'هذا المتصفح لا يدعم WebGL2، لذلك تعذّر تشغيل اللعبة.',
    'i18n_drop_m': 'الهبوط م', 'i18n_drop': 'الهبوط', 'i18n_distance_m': 'المسافة م', 'i18n_distance_km': 'المسافة كم',
    'i18n_top_km_h': 'السرعة القصوى كم/س', 'i18n_air_m': 'القفز م', 'i18n_air': 'القفز ',
    'i18n_sunrise': 'الشروق', 'i18n_sunset': 'الغروب', 'i18n_tuck': 'تسارع', 'i18n_jump': 'قفز', 'i18n_menu': 'القائمة',
    'i18n_sound_on_or_off': 'تشغيل أو كتم الصوت', 'i18n_paused': 'متوقف مؤقتًا',
    'i18n_easy': 'سهل', 'i18n_standard': 'عادي', 'i18n_hard': 'صعب', 'i18n_downhill_line': 'مسار انحدار',
    'i18n_backcountry_line': 'مسار جبلي', 'i18n_replay': 'إعادة', 'i18n_last_replay': 'إعادة الجولة السابقة',
    'i18n_route_card': 'بطاقة المسار', 'i18n_leave_replay': 'إنهاء الإعادة', 'i18n_play_pause': 'تشغيل/إيقاف',
    'i18n_from_the_start': 'من البداية', 'i18n_hide': 'إخفاء', 'i18n_more': 'المزيد', 'i18n_side': 'جانبي',
    'i18n_orbit': 'مدار', 'i18n_broadcast': 'بث', 'i18n_finish': 'النهاية', 'i18n_rings': 'الحلقات',
    'i18n_bonus': 'مكافأة', 'i18n_penalty': 'عقوبة', 'i18n_s': ' ث', 'i18n_time': 'الوقت',
    'i18n_ring_bonus': 'مكافأة الحلقات', 'i18n_top': 'الأسرع', 'i18n_top_km_h_2': 'أعلى سرعة كم/س',
    'i18n_distance_km_2': 'مسافة التزلج كم', 'i18n_drop_m_2': 'الهبوط م', 'i18n_air_s': 'الهواء ث',
    'i18n_air_2': 'في الهواء', 'i18n_line_width_speed_km_h': 'عرض المسار = السرعة كم/س',
    'i18n_missed_rings': 'حلقات فائتة', 'i18n_fastest_stage': 'أسرع مرحلة', 'i18n_speed_along_the_run': 'السرعة على المسار',
    'i18n_drawing_your_line': 'جارٍ رسم المسار…', 'i18n_take_a_screenshot_or_save_it_and_send_it_t': 'التقط صورة أو احفظها وشاركها مع أصدقائك',
    'i18n_this_card_could_not_be_drawn': 'تعذّر إنشاء البطاقة', 'i18n_saving_is_not_possible_here_take_a_screens': 'لا يمكن الحفظ هنا؛ التقط صورة للشاشة',
    'i18n_save_image': 'حفظ الصورة', 'i18n_close': 'إغلاق', 'i18n_auto': 'تلقائي', 'i18n_day': 'نهار',
    'i18n_golden_hour': 'ساعة ذهبية', 'i18n_dusk': 'غسق', 'i18n_night': 'ليل', 'i18n_dawn': 'فجر',
    'i18n_clear': 'صافٍ', 'i18n_light_snow': 'ثلج خفيف', 'i18n_snow': 'ثلج', 'i18n_heavy_snow': 'ثلج كثيف',
    'i18n_thundersnow': 'عاصفة ثلجية رعدية', 'i18n_morning': 'الصباح', 'i18n_midday': 'الظهيرة', 'i18n_afternoon': 'بعد الظهر',
    'i18n_held': 'ثابت', 'i18n_chase': 'ملاحقة', 'i18n_first_person': 'منظور الشخص الأول',
    'i18n_ski_tips': 'مقدمة الزلاجة', 'i18n_low': 'قريب من الثلج', 'i18n_overhead': 'من الأعلى',
    'i18n_left_side': 'الجانب الأيسر', 'i18n_right_side': 'الجانب الأيمن', 'i18n_front': 'أمامي', 'i18n_telephoto': 'مقرّب',
    'i18n_deer': 'غزال', 'i18n_snow_hare': 'أرنب ثلجي', 'i18n_fox': 'ثعلب', 'i18n_ibex': 'وعل',
    'i18n_golden_eagle': 'عقاب ذهبي', 'i18n_animal': 'حيوان', 'i18n_airliner': 'طائرة',
    'i18n_time_2': 'الوقت', 'i18n_weather': 'الطقس', 'i18n_runs': 'المسار', 'i18n_mountain': 'الجبل', 'i18n_encounters': 'لقاءات',
    'i18n_paused_2': 'متوقف مؤقتًا', 'i18n_menu_2': 'القائمة', 'i18n_ski_on': 'تابع التزلج',
    'i18n_photo': 'التصوير', 'i18n_photo_2': 'التصوير', 'i18n_back': 'رجوع', 'i18n_reset': 'إعادة ضبط',
    'i18n_hide_text': 'إخفاء النص', 'i18n_up': 'أعلى', 'i18n_down': 'أسفل',
    'i18n_save': 'حفظ', 'i18n_keep_shooting': 'تابع التصوير', 'i18n_or_press_and_hold_the_picture_to_save_it': 'اضغط مطولًا على الصورة لحفظها',
    'i18n_saved': 'تم الحفظ', 'i18n_could_not_take_the_picture': 'تعذّر التقاط الصورة',
    'i18n_time_weather': 'الوقت والطقس', 'i18n_new_mountain': 'جبل آخر', 'i18n_controls_2': 'التعليمات',
    'i18n_back_to_the_top': 'العودة إلى القمة', 'i18n_versions': 'مقارنة الإصدارات',
    'i18n_leaderboard': 'لوحة المتصدرين', 'i18n_top_speed': 'أعلى سرعة', 'i18n_longest_flight': 'أطول قفزة',
    'i18n_time_skied': 'مدة التزلج', 'i18n_today': 'اليوم', 'i18n_this_week': 'هذا الأسبوع', 'i18n_all_time': 'كل الأوقات',
    'i18n_me': 'أنا', 'i18n_a_skier': 'متزلج', 'i18n_loading': 'جارٍ التحميل…',
    'i18n_no_score_yet_ski_a_run_and_you_are_on_it': 'لا توجد نتائج بعد؛ تزلج لتظهر في القائمة',
    'i18n_nobody_on_the_board_yet_today': 'لا توجد نتائج اليوم بعد', 'i18n_nobody_on_the_board_yet': 'لا توجد نتائج بعد',
    'i18n_the_board_is_getting_ready_look_again_soon': 'القائمة قيد الإعداد، تحقق لاحقًا',
    'i18n_the_board_cannot_be_read_right_now_look_ag': 'تعذرت قراءة القائمة، حاول لاحقًا',
    'i18n_language': 'اللغة', 'i18n_sound_on': 'الصوت: تشغيل', 'i18n_sound_off': 'الصوت: إيقاف',
    'i18n_quality_auto': 'الجودة: تلقائي', 'i18n_quality_high': 'الجودة: عالية',
    'i18n_quality_balanced': 'الجودة: متوازنة', 'i18n_quality_smooth': 'الجودة: سلسة',
    'i18n_reset_to_recommended': 'استعادة الإعدادات الموصى بها', 'i18n_recommended': 'موصى به',
    'i18n_camera_2': 'الكاميرا', 'i18n_skier_motion': 'المتزلج والحركة', 'i18n_picture': 'الصورة',
    'i18n_snow_2': 'الثلج', 'i18n_scene_weather': 'المشهد والطقس', 'i18n_feel': 'الإحساس',
    'i18n_equipment': 'معدات التزلج', 'i18n_skis': 'زلاجات', 'i18n_snowboard': 'لوح تزلج',
    'i18n_ring_challenge': 'تحدي الحلقات', 'i18n_ring_difficulty': 'صعوبة الحلقات',
    'i18n_chase_camera': 'كاميرا الملاحقة', 'i18n_camera_in_trees': 'كاميرا الغابة', 'i18n_through_the_trees': 'عبر الغابة',
    'i18n_woods_flicker': 'وميض الغابة', 'i18n_skier_model': 'نموذج المتزلج', 'i18n_clothing': 'الملابس',
    'i18n_skier_motion_2': 'حركة المتزلج', 'i18n_random': 'عشوائي',
    'i18n_none': 'بلا', 'i18n_light': 'خفيف', 'i18n_strong': 'واضح', 'i18n_off': 'إيقاف', 'i18n_on': 'تشغيل',
    'i18n_new': 'جديد', 'i18n_stronger': 'أقوى', 'i18n_natural': 'طبيعي', 'i18n_deep': 'عميق',
    'Chréa': 'الشريعة', 'Tikjda': 'تيكجدة', 'Tassili n’Ajjer': 'طاسيلي ناجر',
    'Chréa Bowl': 'منحدر الشريعة', 'Tikjda Steeps': 'منحدرات تيكجدة',
    'Djurdjura Forest': 'غابة جرجرة', 'Tala Guilef Rollers': 'مرتفعات تالة غيلف',
    'Theniet el Had Gully': 'وادي ثنية الحد', 'Aurès Jump Line': 'مسار القفز بالأوراس',
    'Kabylie Powder': 'ثلوج القبائل', 'Tikjda Ridge': 'قمة تيكجدة',
    'Atlas Moguls': 'حدبات الأطلس', 'Chréa Forest Trail': 'مسار غابة الشريعة',
    'made by Start Coding Club': 'من تصميم نادي Start Coding Club',
    'i18n_time_3': 'الوقت', 'i18n_time_lapse': 'التصوير السريع', 'i18n_weather_2': 'الطقس',
    'i18n_run': 'المسار', 'i18n_mountain_2': 'الجبل', 'i18n_encounter': 'لقاء', 'i18n_view': 'زاوية الرؤية',
    'i18n_today_s_mountain_2': 'جبل اليوم', 'DAY': 'اليوم', 'SUNRISE': 'الشروق', 'SUNSET': 'الغروب',
    'i18n_today_s_mountain_first_three': 'جبل اليوم · أول ثلاثة مقاطع', 'i18n_today_s_mountain_average_speed': 'جبل اليوم · متوسط السرعة',
    'i18n_today_s_mountain_average_speed_over_its_fi': 'جبل اليوم: متوسط السرعة في أول ثلاثة مقاطع متتالية من القمة. يتغير الجبل عند منتصف الليل بتوقيت بكين، وتُحتسب أفضل نتيجة لكل متزلج.',
    'i18n_your_best_here_today': 'أفضل نتيجة لك اليوم: ', 'i18n_not_skied_here_yet_today': 'لم تتزلج على هذا الجبل اليوم بعد',
  };
  const KEY = 'byto.lang';
  const L = { EN, AR, lang: 'ar', subs: [] };
  const norm = v => v === 'ar' || v === 'en' ? v : null;
  const queryLang = new URLSearchParams(location.search).get('lang');
  let savedLang = null;
  try { savedLang = localStorage.getItem(KEY); } catch (e) { }
  L.lang = norm(queryLang) || norm(savedLang) || 'ar';
  L.en = () => L.lang === 'en';
  L.ar = () => L.lang === 'ar';
  L.t = s => {
    if (s == null) return s;
    const k = String(s), tk = k.trim();
    if (L.lang === 'ar') {
      const translated = AR[k] || AR[tk] || EN[k] || EN[tk];
      return translated != null ? k.replace(tk, translated) : k;
    }
    return EN[k] || (EN[tk] != null ? k.replace(tk, EN[tk]) : k);
  };
  // the page's own fixed words: every text node and label under root is noted once with its Chinese, then shown in the language of the moment
  let fixed = null;
  L.capture = function (root) {
    fixed = [];
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
    while ((n = w.nextNode())) { const k = n.nodeValue.trim(); if (k && (EN[k] != null || AR[k] != null)) fixed.push({ n, zh: n.nodeValue }); }
    for (const e of root.querySelectorAll('[aria-label],[title]')) for (const a of ['aria-label', 'title']) { const v = e.getAttribute(a); if (v && (EN[v] != null || AR[v] != null)) fixed.push({ e, a, zh: v }); }
    L.apply();
  };
  L.apply = function () {
    const r = document.documentElement; r.lang = L.lang;
    r.dir = L.lang === 'ar' ? 'rtl' : 'ltr';
    const app = document.getElementById('app'); if (app) { app.classList.toggle('en', L.lang === 'en'); app.classList.toggle('ar', L.lang === 'ar'); }
    for (const f of fixed || []) { if (f.n) f.n.nodeValue = L.t(f.zh); else f.e.setAttribute(f.a, L.t(f.zh)); }
    for (const e of live) if (e.isConnected || e.parentNode) e.textContent = L.t(e.dataset.zh);
  };
   
   
  const live = [];
  L.live = function (e, zh) { e.dataset.zh = zh; e.textContent = L.t(zh); if (!live.includes(e)) live.push(e); return e; };
  // the player's own pick (kept for next time); whoever shows words is told
  L.set = function (lang) {
    lang = norm(lang); if (!lang || lang === L.lang) return; L.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) { }
    L.apply(); for (const f of L.subs) try { f(lang); } catch (e) { console.warn(e); }
  };
  L.on = f => L.subs.push(f);
  return L;
})();
