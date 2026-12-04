var partition = function(head, x) {
    let smalldummy= new ListNode(0);
    let largedummy= new ListNode(0);
    let small= smalldummy, large= largedummy;
    let curr= head;
    while(curr !== null){
        if(curr.val < x){
            small.next= curr;
            small = small.next;
        } else{
            large.next= curr;
            large=large.next;
        }
        curr=curr.next;
    }
    small.next=largedummy.next;
    large.next=null;
    return smalldummy.next;
};