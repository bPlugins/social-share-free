<?php
if (!defined('ABSPATH')) exit;

/**
 * Lets Pro be activated while this plugin is active.
 *
 * Pro's main file starts with
 *   if (function_exists('bssb_fs')) { bssb_fs()->set_basename(true, __FILE__); } else { ...load Pro... }
 * so in the request that activates Pro, bssb_fs() is what stops Pro from loading the
 * same constants and classes a second time. From the next request on, only Pro loads.
 * This is not an SDK: it stores nothing and sends nothing. The function name cannot
 * change, because Pro copies already installed look for exactly this name.
 */
class BSSB_Pro_Handoff
{
    /**
     * Called by Pro. Intentionally does nothing.
     *
     * @param bool   $is_premium Unused; passed by Pro.
     * @param string $file       Unused; Pro's main plugin file.
     * @return void
     */
    public function set_basename($is_premium, $file) // phpcs:ignore Generic.CodeAnalysis.UnusedFunctionParameter.FoundAfterLastUsed -- Signature Pro calls.
    {
    }
}

function bssb_fs()
{
    static $bssb_handoff = null;

    if (null === $bssb_handoff) {
        $bssb_handoff = new BSSB_Pro_Handoff();
    }

    return $bssb_handoff;
}
