<?php
/**
 * The base configuration for WordPress
 *
 * The wp-config.php creation script uses this file during the installation.
 * You don't have to use the website, you can copy this file to "wp-config.php"
 * and fill in the values.
 *
 * This file contains the following configurations:
 *
 * * Database settings
 * * Secret keys
 * * Database table prefix
 * * ABSPATH
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/
 *
 * @package WordPress
 */

// ** Database settings - You can get this info from your web host ** //
/** The name of the database for WordPress */
define( 'DB_NAME', 'demo' );

/** Database username */
define( 'DB_USER', 'root' );

/** Database password */
define( 'DB_PASSWORD', '' );

/** Database hostname */
define( 'DB_HOST', '127.0.0.1:3307' );

/** Database charset to use in creating database tables. */
define( 'DB_CHARSET', 'utf8mb4' );

/** The database collate type. Don't change this if in doubt. */
define( 'DB_COLLATE', '' );

/**#@+
 * Authentication unique keys and salts.
 *
 * Change these to different unique phrases! You can generate these using
 * the {@link https://api.wordpress.org/secret-key/1.1/salt/ WordPress.org secret-key service}.
 *
 * You can change these at any point in time to invalidate all existing cookies.
 * This will force all users to have to log in again.
 *
 * @since 2.6.0
 */
define( 'AUTH_KEY',         'a78^ oC6l,AE4!dbp2A_nmg-m4e9,,_4}zJB+7T<IL${EEmC)G4d(@?#z:^Z--%p' );
define( 'SECURE_AUTH_KEY',  'J-;+Cz4RX{v5vxBxENXrGy.#tTF<RPYb~<4N`pR@b>)7*v8l(^pUkZC)7]LH|Mz)' );
define( 'LOGGED_IN_KEY',    'v/!t9Rx,3`n2Dy9(dzA#O}[HOEg->4W+Mfe+Nb]E_&eE{)qctm[,oZS]#<vOg`5J' );
define( 'NONCE_KEY',        '@AAk`Q+#BKboo~]VhFp?  ;;DO>KzfM,ei9CoHc]`.y/{TtR|cB>J5862 [X+[kg' );
define( 'AUTH_SALT',        '{z_.PJ6|m)uC^h??u~lOg?{k&M:2Y;>XYe-0nvc`9D^:.eMp7Oo^h_ >4v{7<hul' );
define( 'SECURE_AUTH_SALT', ')8,5TN{/zFg]7.FM;&0((k|j/nkJ~)fQ0j!gpo`%4|~G*!38<`0jZ`%fV9#h*Q.e' );
define( 'LOGGED_IN_SALT',   '_hCR/Ay/yI_VDW}H$mr[b%V ;o1AOy ,gT];:3Xgae4W_5`mApOmuR}<>zeM)nF-' );
define( 'NONCE_SALT',       'q&SuqU]M0euc$ch{|b|s4KehKC*}`S>zmy^_!kC9M$+DS{oY_$^YtxsR|XbJtxtS' );

/**#@-*/

/**
 * WordPress database table prefix.
 *
 * You can have multiple installations in one database if you give each
 * a unique prefix. Only numbers, letters, and underscores please!
 *
 * At the installation time, database tables are created with the specified prefix.
 * Changing this value after WordPress is installed will make your site think
 * it has not been installed.
 *
 * @link https://developer.wordpress.org/advanced-administration/wordpress/wp-config/#table-prefix
 */
$table_prefix = 'wp_';

/**
 * For developers: WordPress debugging mode.
 *
 * Change this to true to enable the display of notices during development.
 * It is strongly recommended that plugin and theme developers use WP_DEBUG
 * in their development environments.
 *
 * For information on other constants that can be used for debugging,
 * visit the documentation.
 *
 * @link https://developer.wordpress.org/advanced-administration/debug/debug-wordpress/
 */
define( 'WP_DEBUG', false );

/* Add any custom values between this line and the "stop editing" line. */



/* That's all, stop editing! Happy publishing. */

/** Absolute path to the WordPress directory. */
if ( ! defined( 'ABSPATH' ) ) {
	define( 'ABSPATH', __DIR__ . '/' );
}

/** Sets up WordPress vars and included files. */
require_once ABSPATH . 'wp-settings.php';