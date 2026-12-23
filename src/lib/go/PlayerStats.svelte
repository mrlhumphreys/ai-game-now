<script lang="ts">
  import type PlayerStat from '#lib/go/interfaces/PlayerStat';

  import exists from '#lib/utils/exists';

  function getPlayerPrisonerCount(playerStats: Array<PlayerStat>, playerNumber: number): string {
    var ps = playerStats.find(function(p: PlayerStat) { return p.playerNumber === playerNumber; });
    if (ps !== undefined) {
      return `${ps.prisonerCount} stones captured`;
    } else {
      return '';
    }
  }

  function getDisplayPassed(playerStats: Array<PlayerStat>): boolean {
    return playerStats.find(function(ps: PlayerStat) { return ps.passed; }) !== undefined;
  }

  function getDisplayScore(playerOneScore: number, playerTwoScore: number): boolean {
    return exists(playerOneScore) && exists(playerTwoScore);
  }

  function getPlayerScoreDisplay(playerScore: number): string {
    if (exists(playerScore)) {
      return `${playerScore} points`;
    } else {
      return '-';
    }
  }

  function getPlayerPassedDisplay(playerStats: Array<PlayerStat>, playerNumber: number): string {
    var ps = playerStats.find(function(p: PlayerStat) { return p.playerNumber === playerNumber; });

    if (ps !== undefined && ps.passed) {
      return 'Passed';
    } else {
      return '-';
    }
  }

  export let playerStats;
  export let playerOneScore;
  export let playerTwoScore;

  $: playerStats;
  $: playerOnePrisonerCount = getPlayerPrisonerCount(playerStats, 1);
  $: playerTwoPrisonerCount = getPlayerPrisonerCount(playerStats, 2);
  $: displayScore = getDisplayScore(playerOneScore, playerTwoScore);
  $: displayPassed = getDisplayPassed(playerStats);
  $: playerOneScoreDisplay = getPlayerScoreDisplay(playerOneScore);
  $: playerTwoScoreDisplay = getPlayerScoreDisplay(playerTwoScore);
  $: playerOnePassedDisplay = getPlayerPassedDisplay(playerStats, 1);
  $: playerTwoPassedDisplay = getPlayerPassedDisplay(playerStats, 2);
</script>

<table class="go_player_stats">
  <tbody>
    <tr>
      <td class="go_player_one">{playerOnePrisonerCount}</td>
      <td class="go_player_two">{playerTwoPrisonerCount}</td>
    </tr>
    {#if displayScore}
      <tr>
        <td class="go_player_one">{playerOneScoreDisplay}</td>
        <td class="go_player_two">{playerTwoScoreDisplay}</td>
      </tr>
    {/if}
    {#if displayPassed}
      <tr>
        <td class="go_player_one">{playerOnePassedDisplay}</td>
        <td class="go_player_two">{playerTwoPassedDisplay}</td>
      </tr>
    {/if}
  </tbody>
</table>

<style lang="scss">
  @use '#lib/styles/colors.scss' as colors;

  .go_player_stats {
    width: 100%;
    border-top: solid 1px colors.$gray-20;

    .go_player_one {
      color: colors.$gray-90;
      background-color: colors.$gray-20;
    }

    .go_player_two {
      color: colors.$gray-20;
      background-color: colors.$spot-colour;
    }

    td {
      width: 50%;
      padding: 0.5em 0px;
      text-align: center;
    }
  }
</style>

