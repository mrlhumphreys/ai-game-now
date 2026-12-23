<script lang="ts">
  import calculatePositionClass from '#lib/utils/calculatePositionClass';

  export let square;
  export let pov;
  export let touchSquare;

  $: positionClass = calculatePositionClass(square, pov, 10, 10);
  $: marked = square.marked;
</script>

<div class={'square ' + positionClass + ' marked_' + marked} role="button" onclick={() => touchSquare(square.id)}>
</div>

<style lang="scss">
  @use '#lib/styles/colors.scss' as colors;
  @use '#lib/styles/international_draughts_position.scss' as international-draughts-position;

  .square {
    position: absolute;
    width: 10%;
    height: 10%;
    z-index: 2;

    &.marked_true {
      background-color: colors.$spot-colour;
    }
  }
</style>

