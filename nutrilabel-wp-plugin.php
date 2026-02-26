<?php
/**
 * Plugin Name: NutriLabel AI - Professional Nutrition Label Maker
 * Plugin URI: https://nutrilabel.ai
 * Description: An AI-driven FDA and CFIA compliant nutrition label generator. Use shortcode [nutrilabel_ai] to display.
 * Version: 2.7.0
 * Author: NutriLabel Engineering
 * Text Domain: nutrilabel-ai
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit;
}

/**
 * 1. SERVER-LEVEL FIXES: Ensure .tsx and .ts are treated as JavaScript
 */
add_action('init', function() {
    if (isset($_GET['nutrilabel_serve_file'])) {
        $file = sanitize_text_field($_GET['nutrilabel_serve_file']);
        $file_path = plugin_dir_path(__FILE__) . $file;
        
        if (file_exists($file_path) && (str_ends_with($file, '.ts') || str_ends_with($file, '.tsx'))) {
            header('Content-Type: application/javascript');
            readfile($file_path);
            exit;
        }
    }
});

add_filter('upload_mimes', function($mimes) {
    $mimes['ts'] = 'application/javascript';
    $mimes['tsx'] = 'application/javascript';
    return $mimes;
});

/**
 * 2. ADMIN MENU
 */
function nutrilabel_ai_add_admin_menu() {
    add_menu_page('NutriLabel AI', 'NutriLabel AI', 'manage_options', 'nutrilabel-ai', 'nutrilabel_ai_admin_page', 'dashicons-barcode', 6);
}
add_action( 'admin_menu', 'nutrilabel_ai_add_admin_menu' );

function nutrilabel_ai_admin_page() {
    if (isset($_POST['nutrilabel_save_settings']) && check_admin_referer('nutrilabel_save_settings_action')) {
        update_option('nutrilabel_gemini_api_key', sanitize_text_field($_POST['gemini_api_key']));
        echo '<div class="updated"><p>Settings saved.</p></div>';
    }
    $api_key = get_option('nutrilabel_gemini_api_key', '');
    ?>
    <div class="wrap">
        <div style="max-width: 800px; margin: 40px auto; background: white; padding: 40px; border-radius: 20px; box-shadow: 0 10px 30px rgba(0,0,0,0.05); font-family: sans-serif;">
            <div style="color: #00c389; font-size: 50px; margin-bottom: 20px; text-align: center;"><i class="dashicons dashicons-barcode" style="font-size: 50px; width: 50px; height: 50px;"></i></div>
            <h1 style="font-weight: 900; letter-spacing: -1px; margin-bottom: 10px; text-align: center;">NutriLabel Studio AI</h1>
            <p style="color: #64748b; font-size: 16px; margin-bottom: 30px; text-align: center;">Professional compliance engine configuration.</p>
            
            <form method="post" action="">
                <?php wp_nonce_field('nutrilabel_save_settings_action'); ?>
                <div style="background: #f8fafc; padding: 25px; border-radius: 15px; border: 1px solid #f1f5f9; margin-bottom: 20px;">
                    <label style="display: block; font-weight: 800; color: #334155; font-size: 11px; text-transform: uppercase; margin-bottom: 10px;">Gemini API Key</label>
                    <input type="password" name="gemini_api_key" value="<?php echo esc_attr($api_key); ?>" style="width: 100%; padding: 12px; border-radius: 8px; border: 1px solid #cbd5e1; font-family: monospace;" placeholder="Enter your Gemini API Key">
                    <p style="font-size: 11px; color: #94a3b8; margin-top: 8px;">Get your key from <a href="https://aistudio.google.com/" target="_blank">Google AI Studio</a>.</p>
                </div>

                <div style="background: #f8fafc; padding: 25px; border-radius: 15px; border: 1px solid #f1f5f9; margin-bottom: 30px;">
                    <p style="margin: 0 0 10px 0; font-weight: 800; color: #334155; font-size: 11px; text-transform: uppercase;">Shortcode Usage</p>
                    <code style="display: block; font-size: 18px; padding: 10px; color: #00c389; font-weight: 900; background: white; border-radius: 8px; border: 1px solid #e2e8f0;">[nutrilabel_ai]</code>
                    <p style="font-size: 11px; color: #94a3b8; margin-top: 8px;">Paste this shortcode on any page or post to display the label maker.</p>
                </div>

                <div style="display: flex; gap: 15px; align-items: center;">
                    <input type="submit" name="nutrilabel_save_settings" class="button button-primary" value="Save Configuration" style="height: auto; padding: 10px 25px; font-weight: 900; border-radius: 8px; background: #00c389; border: none; cursor: pointer;">
                    <a href="<?php echo esc_url( admin_url('post-new.php?post_type=page') ); ?>" class="button" style="height: auto; padding: 10px 25px; font-weight: 900; border-radius: 8px;">Create New App Page</a>
                </div>
            </form>
        </div>
    </div>
    <?php
}

/**
 * 3. ASSET INJECTION
 */
function nutrilabel_ai_load_scripts() {
    // Check is_singular() instead of has_shortcode() because page builders hide shortcodes from the standard content string
    if ( is_singular() ) {
        
        $plugin_url = trailingslashit( plugin_dir_url( __FILE__ ) );
        
        add_action('wp_head', function() use ($plugin_url) {
            $dist_url = $plugin_url . 'dist/assets/';
            $has_build = file_exists(plugin_dir_path(__FILE__) . 'dist/assets/index.js');
            
            if ($has_build) {
                ?>
                <link rel="stylesheet" href="<?php echo $dist_url; ?>index.css">
                <script type="module" src="<?php echo $dist_url; ?>index.js"></script>
                <?php
            } else {
                $base_url = home_url('index.php?nutrilabel_serve_file=');
                ?>
                <script type="importmap">
                {
                  "imports": {
                    "react": "https://esm.sh/react@19",
                    "react-dom": "https://esm.sh/react-dom@19",
                    "react-dom/client": "https://esm.sh/react-dom@19/client",
                    "@google/genai": "https://esm.sh/@google/genai@1.35.0",
                    "framer-motion": "https://esm.sh/framer-motion@11",
                    "lucide-react": "https://esm.sh/lucide-react@0.400.0",
                    "motion": "https://esm.sh/framer-motion@11",
                    "./App.tsx": "<?php echo $base_url; ?>App.tsx",
                    "../App": "<?php echo $base_url; ?>App.tsx",
                    "../../App": "<?php echo $base_url; ?>App.tsx",
                    "./types.ts": "<?php echo $base_url; ?>types.ts",
                    "../types": "<?php echo $base_url; ?>types.ts",
                    "../types.ts": "<?php echo $base_url; ?>types.ts",
                    "../../types": "<?php echo $base_url; ?>types.ts",
                    "../../types.ts": "<?php echo $base_url; ?>types.ts",
                    "./components/Sidebar.tsx": "<?php echo $base_url; ?>components/Sidebar.tsx",
                    "./components/Dashboard.tsx": "<?php echo $base_url; ?>components/Dashboard.tsx",
                    "../Dashboard": "<?php echo $base_url; ?>components/Dashboard.tsx",
                    "./components/views/RecipesView.tsx": "<?php echo $base_url; ?>components/views/RecipesView.tsx",
                    "./components/views/IngredientsView.tsx": "<?php echo $base_url; ?>components/views/IngredientsView.tsx",
                    "./components/views/PricingView.tsx": "<?php echo $base_url; ?>components/views/PricingView.tsx",
                    "./components/AuthModal.tsx": "<?php echo $base_url; ?>components/AuthModal.tsx",
                    "../AuthModal": "<?php echo $base_url; ?>components/AuthModal.tsx",
                    "./components/NutritionLabel": "<?php echo $base_url; ?>components/NutritionLabel.tsx",
                    "../NutritionLabel": "<?php echo $base_url; ?>components/NutritionLabel.tsx",
                    "./services/geminiService": "<?php echo $base_url; ?>services/geminiService.ts",
                    "../../services/geminiService": "<?php echo $base_url; ?>services/geminiService.ts",
                    "./services/dbService": "<?php echo $base_url; ?>services/dbService.ts"
                  }
                }
                </script>
                <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
                <script type="text/babel" data-type="module" data-presets="react,typescript" src="<?php echo home_url('index.php?nutrilabel_serve_file=index.tsx'); ?>"></script>
                <?php
            }
            ?>
            <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Lato:wght@400;700;900&family=Merriweather:wght@700;900&display=swap">
            <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
            <script src="https://cdn.tailwindcss.com"></script>
            <script>
              window.process = { 
                env: { 
                  API_KEY: "<?php echo get_option('nutrilabel_gemini_api_key', getenv('GEMINI_API_KEY')); ?>",
                  GEMINI_API_KEY: "<?php echo get_option('nutrilabel_gemini_api_key', getenv('GEMINI_API_KEY')); ?>"
                } 
              };
              tailwind.config = {
                theme: {
                  extend: {
                    colors: { primary: '#00c389', primaryDark: '#00a676', secondary: '#1e293b' },
                    fontFamily: { sans: ['Lato', 'sans-serif'], serif: ['Merriweather', 'serif'] }
                  }
                }
              };
            </script>
            <style>
                .no-scrollbar::-webkit-scrollbar { display: none; }
                .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
                .nutrilabel-ai-wrapper { font-family: 'Lato', sans-serif; }
                #nutrilabel-wp-root { min-height: 900px; background: #f8fafc; }
            </style>
            <?php
        }, 0);

        add_action('wp_footer', function() use ($plugin_url) {
            $current_user = wp_get_current_user();
            $config = array(
                'isWP' => true,
                'isLoggedIn' => is_user_logged_in(),
                'isAdmin' => current_user_can('manage_options'),
                'userName' => $current_user->display_name,
                'loginUrl' => wp_login_url( get_permalink() )
            );
            ?>
            <script>window.nutrilabel_wp_config = <?php echo json_encode( $config ); ?>;</script>
            <?php
            // The script is now loaded in wp_head for production or via Babel in wp_head for dev
            ?>
            <?php
        }, 999);
    }
}
add_action( 'wp_enqueue_scripts', 'nutrilabel_ai_load_scripts' );

/**
 * 4. SHORTCODE RENDERER
 */
function nutrilabel_ai_shortcode() {
    ob_start();
    ?>
    <div class="nl-app-boundary">
        <div id="nutrilabel-wp-root" class="nl-target-mount">
            <div class="nl-full-loader">
                <div class="nl-loader-inner">
                    <i class="fa-solid fa-barcode fa-spin-pulse"></i>
                    <h2>Studio Synchronization</h2>
                    <p>Connecting to AI Regulatory Hub...</p>
                    <div class="nl-meter"><span style="width: 45%"></span></div>
                    <div class="nl-status">ESTABLISHING SECURE PROTOCOL</div>
                </div>
            </div>
        </div>
    </div>

    <style>
        .nl-app-boundary {
            display: block !important;
            position: relative !important;
            width: 100vw !important;
            left: 50% !important;
            transform: translateX(-50%) !important;
            background: #f8fafc !important;
            z-index: 99999 !important;
            min-height: 100vh !important;
            overflow: hidden !important;
        }
        .nl-full-loader {
            display: flex !important;
            align-items: center !important;
            justify-content: center !important;
            height: 900px !important;
            width: 100% !important;
            background: #f8fafc !important;
        }
        .nl-loader-inner {
            background: white !important;
            padding: 80px 40px !important;
            border-radius: 40px !important;
            box-shadow: 0 40px 100px rgba(0,0,0,0.08) !important;
            text-align: center !important;
            max-width: 400px !important;
            width: 90% !important;
        }
        .nl-loader-inner i { font-size: 60px !important; color: #00c389 !important; margin-bottom: 20px !important; }
        .nl-loader-inner h2 { font-weight: 900 !important; color: #1e293b !important; font-size: 22px !important; margin: 0 0 10px 0 !important; text-transform: uppercase !important; letter-spacing: 2px !important; }
        .nl-loader-inner p { color: #94a3b8 !important; font-size: 14px !important; font-weight: 600 !important; margin-bottom: 30px !important; }
        .nl-meter { height: 6px !important; background: #f1f5f9 !important; border-radius: 10px !important; overflow: hidden !important; position: relative !important; }
        .nl-meter span { display: block !important; height: 100% !important; background: #00c389 !important; animation: nl-pulse 2s infinite ease-in-out !important; }
        .nl-status { margin-top: 20px !important; font-size: 9px !important; color: #cbd5e1 !important; font-weight: 900 !important; letter-spacing: 3px !important; }
        @keyframes nl-pulse {
            0% { width: 0%; left: 0%; }
            50% { width: 100%; left: 0%; }
            100% { width: 0%; left: 100%; }
        }
        body { overflow-x: hidden !important; }
    </style>
    <?php
    return ob_get_clean();
}
add_shortcode( 'nutrilabel_ai', 'nutrilabel_ai_shortcode' );
