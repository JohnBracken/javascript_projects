//Script to load a json file of stars and display on a webpage.

//Function to work with data from the JSON file
function stars_output(stars) {

    //Create a tiles container to hold all the image tiles for the web page
    const tilesContainer = document.querySelector('section.tiles-container');
    document.querySelector('main').appendChild(tilesContainer);

    //Array of image files to use.
    let matchingImages = ["1_sirius.JPG", "2_canopus.png", "3_alpha_centauri_a.jpg", "4_arcturus.png",
                          "5_vega.png","6_capella.png","7_rigel.jpeg","8_procyon.png","9_achernar.png",
                          "10_hadar.png","11_betelgeuse.jpg","12_altair.png","13_acrux_a.jpg","14_aldebaran.png",
                          "15_antares.png", "16_spica.png","17_pollux.jpg", "18_fomalhaut.jpg", "19_deneb.jpg",
                          "20_mimosa.png", "21_regulus.png","22_adhara.png", "23_castor.jpg", "24_gacrux.jpg",
                          "25_shaula.png", "26_bellatrix.png", "27_elnath.png", "28_miaplacidus.png", "29_alnilam.jpg",
                          "30_alnitak.png", "31_alnair.png", "32_alioth.png", "33_regor.jpg", "34_dubhe.jpg",
                          "35_mirfak.png", "36_wezen.png", "37_kaus_australis.png", "38_alkaid.png", "39_avior.jpg",
                          "40_girtab.png", "41_menkalinan.png", "42_atria.png", "43_alhena.jpg", "44_peacock.jpg",
                          "45_delta_vel.jpg", "46_mirzam.png", "47_alphard.png", "48_algieba.png", "49_hamal.jpg",
                          "50_polaris.png", "51_nunki.jpg", "52_deneb_kaitos.jpg", "53_saiph.jpg", "54_alpheratz.png",
                          "55_mizar.jpg", "56_menkent.jpg", "57_mirach.png", "58_rasalhague.png", "59_kochab.jpg",
                          "60_beta_gruis.jpg", "61_algol.png", "62_denebola.png", "63_almach.jpg", "64_muhlifain.png",
                          "65_sadr.jpg", "66_suhail.jpg", "67_mintaka.jpg", "68_alphecca.png", "69_shedar.png",
                          "70_eltanin.jpg", "71_naos.jpg", "72_aspidiske.png", "73_caph.jpg", "74_epsilon_sco.jpg",
                          "75_epsilon_centauri.jpg", "76_kakkab.png", "77_eta_centauri.jpg", "78_dschubba.png",
                          "79_merak.png", "80_ankaa.jpg", "81_enif.jpg", "82_kappa_sco.png", "83_scheat.jpg",
                          "84_sabik.jpg", "85_phecda.png", "86_alderamin.png", "87_aludra.png", "88_gienah_cygni.png",
                          "89_gamma_cas.jpg", "90_markab.png", "91_graffias.jpg", "92_markeb.png", "93_menkar.png",
                          "94_zeta_cen.png", "95_zeta_oph.png", "96_zosma.png", "97_arneb.png", "98_gienah.png",
                          "99_izar.png", "100_delta_cen.jpg", "101_zubeneschamali.png", "102_ascella.png",
                          "103_theta_aur.png", "104_phact.png", "105_sheratan.png", "106_kraz.jpg", "107_unukalhai.png",
                          "108_beta_lup.png", "109_ruchbah.png", "110_muphrid.jpg", "111_lesath.png", "112_alpha_muscae.jpg",
                          "113_mu_vel.jpg", "114_iota_aurigae.png", "115_pi_pup.jpg", "116_kaus_media.png",
                          "117_tarazed.png", "118_porrima.png", "119_eta_draconis.png", "120_yed_prior.jpg",
                          "121_iota_cen.png", "122_zubenelgenubi.jpg", "123_theta_car.jpg", "124_iota_ori.png",
                          "125_kornepheros.png", "126_cebalrai.jpg", "127_gamma_lup.png", "128_cursa.jpg",
                          "129_rastaban.jpg", "130_delta_cru.png", "131_beta_hyi.png", "132_cor_caroli.jpg",
                          "133_tureis.png", "134_zeta_her.jpg", "135_kaus_borealis.jpg", "136_tau_scorpii.jpg",
                          "137_algenib.png", "138_vindemiatrix.png", "139_nihal.png", "140_zeta_per.png", "141_beta_tra.png",
                          "142_beta_ara.png", "143_apha_hydri.jpg", "144_alpha_tucanae.jpg", "145_alcyone.jpg",
                          "146_delta_cyg.jpg", "147_deneb_algedi.jpg", "148_tejat.png", "149_epsilon_persei.jpg",
                          "150_pi_sco.png", "151_sigma_scorpii.jpg", "152_gamma_tra.png", "153_pi_sagittari.jpg",
                          "154_gomeisa.png", "155_sadalsuud.jpg", "156_gamma_per.png", "157_tau_pup.jpg", "158_matar.jpg",
                          "159_alpha_ara.jpg", "160_algorab.png", "161_upsilon_carinae.png", "162_zaurak.jpg", "163_sadalmelik.png",
                          "164_algenubi.png", "165_mebsuta.jpg", "166_zeta_aquilae.jpg", "167_almaaz.png", "168_alnasl.png",
                          "169_zeta_tau.png", "170_beta_tri.png", "171_gamma_hydrae.jpg", "172_minkar.png", "173_alpha_centauri_b.jpg",
                          "174_acrux_b.jpg"]; 
                          
    //Loop through the stars array and create a div element for each star to store the star tile front and back.
    for (let i=0; i<stars.length; ++i) {

        //Get loop id for json element
        star_id = String(i);
        let newDiv = document.createElement("div");
        newDiv.className = 'tile';
        newDiv.onclick = function(){this.classList.toggle('flipped')};
        tilesContainer.appendChild(newDiv);

        let innerDiv = document.createElement("div");
        innerDiv.className = 'tile-inner';
        newDiv.appendChild(innerDiv);
        let frontDiv = document.createElement("div");
        frontDiv.className = 'tile-front';
        
        //Load star image for the front of the tile
        let img = document.createElement("img");
        img.alt = "Image not available";
        img.src = `./star_pics/${matchingImages[i]}`;
        frontDiv.appendChild(img);
        innerDiv.appendChild(frontDiv);

        let backDiv = document.createElement("div");
        backDiv.className = 'tile-back';
        
        //File in the back of the tile with star data from the JSON array element
        let starresults = document.createElement("p"); 
        starresults.innerHTML = `<b>Star ID:</b> ${stars[i]["RANK"]}<br>
                                 <b>Star Proper Name:</b> ${stars[i]["PROPER NAME"]}<br>
                                 <b>Star Greek Name:</b> ${stars[i]["GREEK LETTER NAME"]}<br>
                                 <b>Star Class:</b> ${stars[i]["CLASS"]}<br>
                                 <b>Distance from Sun (LY):</b> ${stars[i]["DIST (LY)"]}<br>
                                 <b>Apparent Magnitude:</b> ${stars[i]["APP MAG"]}<br>
                                 <b>Absolute Magnitude:</b> ${stars[i]["ABS MAG"]}<br>
                                 <b>Radial Velocity (km/s):</b> ${stars[i]["RAD VEL (km/s)"]}<br>
                                 <b>Velocity (km/s):</b> ${stars[i]["VEL (km/s)"]}<br>
                                 <b>Remarks:</b> ${stars[i]["REMARKS"]}<br><br>`;
        backDiv.appendChild(starresults);
        innerDiv.appendChild(backDiv);
    }
}
    

    

//Load, parse and extract the JSON star data onto the site.
fetch('./stars_sorted_rank.json')
    .then(function(response) { return response.json(); }) // Parse JSON
    .then(stars_output)
    .catch(function(error) { console.error('Failed to fetch data:', error);});  //Error handling













