import { BotanicalFlower } from '../garden/BotanicalFlower';
import { Butterfly } from '../garden/Butterfly';
import {
  DistantTreeline,
  FernFrond,
  ForestEdgeTree,
  HangingVine,
  WoodlandMossBank,
} from '../garden/ForestFoliage';
import './HeroForestBackdrop.css';

/**
 * Multi-layered Midnight Botanical Garden environment for the Hero section:
 * - Twilight deep-forest & misty-teal sky + soft moonlight halo & rays
 * - Distant conifer/woodland silhouettes + drifting low mist
 * - Framing gnarled edge trees, overlapping leaves, hanging moss & vines
 * - Foreground mossy banks, ferns, and hover-blooming wildflowers
 */
export function HeroForestBackdrop() {
  return (
    <>
      {/* Background & mid-ground woodland atmosphere (behind FireflyCanvas) */}
      <div className="hero-backdrop" aria-hidden="true">
        <div className="hero-sky" />
        <div className="hero-clearing-light" />

        {/* Soft moonlight rays filtering down through the branches */}
        <div className="hero-sunbeam hero-sunbeam--primary" />
        <div className="hero-sunbeam hero-sunbeam--secondary" />
        <div className="hero-sunbeam hero-sunbeam--center" />

        {/* Distant misty woodland treeline */}
        <DistantTreeline className="hero-distant-trees" />
        <div className="hero-mist" />

        {/* Framing woodland trees with dense overlapping leaves */}
        <ForestEdgeTree side="left" className="hero-tree hero-tree--left" />
        <ForestEdgeTree side="right" className="hero-tree hero-tree--right" />

        {/* Swaying hanging vines from upper canopy */}
        <HangingVine length={215} className="hero-vine hero-vine--left-1" />
        <HangingVine length={155} className="hero-vine hero-vine--left-2" />
        <HangingVine length={205} className="hero-vine hero-vine--right-1" />
        <HangingVine length={150} className="hero-vine hero-vine--right-2" />

        {/* Subtle resting/hovering butterflies in the clearing */}
        <div className="hero-butterfly hero-butterfly--top-right">
          <Butterfly accent="lavender" size={42} />
        </div>
        <div className="hero-butterfly hero-butterfly--mid-left">
          <Butterfly accent="gold" size={34} slow />
        </div>
      </div>

      {/* Foreground mossy floor, ferns & illustrated wildflowers */}
      <div className="hero-foreground-layer" aria-hidden="true">
        <WoodlandMossBank className="hero-floor-silhouette" />

        {/* Left foreground ferns & wildflowers */}
        <div className="hero-cluster hero-cluster--left">
          <FernFrond size={172} shade="deep" className="hero-fern hero-fern--1" />
          <FernFrond size={146} shade="evergreen" flip className="hero-fern hero-fern--2" />
          <FernFrond size={126} shade="sage" className="hero-fern hero-fern--3" />

          <BotanicalFlower
            variant="blush"
            species="woodland"
            size={78}
            interactive
            className="hero-wildflower hero-wildflower--l1"
          />
          <BotanicalFlower
            variant="moonlight"
            species="cosmos"
            size={64}
            interactive
            className="hero-wildflower hero-wildflower--l2"
          />
          <BotanicalFlower
            variant="gold"
            species="woodland"
            size={56}
            interactive
            className="hero-wildflower hero-wildflower--l3"
          />
          <BotanicalFlower
            variant="lavender"
            species="bellflower"
            size={70}
            interactive
            className="hero-wildflower hero-wildflower--l4"
          />
        </div>

        {/* Right foreground ferns & wildflowers */}
        <div className="hero-cluster hero-cluster--right">
          <FernFrond size={174} shade="deep" flip className="hero-fern hero-fern--4" />
          <FernFrond size={148} shade="evergreen" className="hero-fern hero-fern--5" />
          <FernFrond size={124} shade="sage" flip className="hero-fern hero-fern--6" />

          <BotanicalFlower
            variant="lavender"
            species="woodland"
            size={78}
            interactive
            className="hero-wildflower hero-wildflower--r1"
          />
          <BotanicalFlower
            variant="gold"
            species="cosmos"
            size={62}
            interactive
            className="hero-wildflower hero-wildflower--r2"
          />
          <BotanicalFlower
            variant="blush"
            species="bellflower"
            size={72}
            interactive
            className="hero-wildflower hero-wildflower--r3"
          />
          <BotanicalFlower
            variant="moonlight"
            species="woodland"
            size={54}
            interactive
            className="hero-wildflower hero-wildflower--r4"
          />
        </div>
      </div>
    </>
  );
}
