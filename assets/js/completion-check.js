(() => {
  const box = document.getElementById("completion-check");
  const [progress, kind, sold, finished, region] = box.querySelectorAll("select");
  const steps = box.querySelector("ol");
  const jump = box.querySelector("button");
  function update(){
    steps.replaceChildren();
    function add(text){
      const li = document.createElement("li");
      li.textContent = text;
      steps.append(li);
    }
    if(progress.value === "99") add("Compare the pause menu with the Collection screen. If they disagree, check the number of trinkets in your bag before searching rooms again.");
    if(sold.value !== "no" && kind.value !== "room") add("Check the pawn shop for a sold trinket. If you find one, buy it back and recheck both counters. A player reported this fixed a 99% mismatch.");
    if(kind.value === "trinket") add("Compare your bag with the trinket list below. Note the missing name before retracing the pickup route.");
    else add("Open the map and note the region with an incomplete counter. If you have the All-Seeing Skull, check the indicated room and its neighbors.");
    if(region.value === "other") add("The room finder only covers Sandfalls and Bone Beach. For other regions, use the cleanup guide below and record the room and missing item type.");
    else add("Continue to the finder below. Your region will be selected for you. Choose the item type and the Skull signal to narrow down the results.");
    if(finished.value === "yes") add("Before starting NG+, compare your remaining gaps against the cleanup checklist.");
    jump.hidden = region.value === "other";
  }
  box.addEventListener("change",update);
  jump.addEventListener("click",()=>{
    const choice=document.querySelector('[data-group="region"][data-value="'+region.value+'"]');
    choice.click();
    document.querySelector(".finder-progress").scrollIntoView({block:"center"});
  });
  update();
})();
