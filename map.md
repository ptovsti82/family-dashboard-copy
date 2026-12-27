---
layout: default
title: World Map
---

<style>
    #map-wrap {
        position: fixed;
        top: 0;
        left: 0; right: 0;
        bottom: 0;
        overflow: hidden;
        z-index: 0;
    }

    #map-wrap iframe {
        width: 100%;
        height: 100%;
        border: none;
        display: block;

        /* lets pan and pinch-zoom reach the map on touchscreens */
        touch-action: manipulation;
    }
</style>

<div id="map-wrap">
    <iframe
        src="https://www.google.com/maps?q={{ site.map_query | url_encode }}&z=12&output=embed"
        allowfullscreen loading="lazy" referrerpolicy="no-referrer-when-downgrade" title="Family map"></iframe>
</div>
