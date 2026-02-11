import java.util.*;

class Sample 
{
    public static void main(String[] args) {
        LinkedList<Integer> a1 = new LinkedList<>();
        LinkedList<Integer> a2 = new LinkedList<>();
        LinkedList<Integer> res = new LinkedList<>();

        a1.add(1);
        a1.add(2);
        a1.add(4);
        a1.add(3);
        a2.add(2);
        a2.add(3);
        a2.add(6);

        int i = 0, j = 0;
        int quotient = 0;
        int sum = 0;

        while(i < a1.size() && j < a2.size())
        {
            sum += quotient + a1.get(i) + a2.get(j);

            int remainder = sum % 10;
            System.out.print(remainder+" ");
            quotient = sum / 10;
            res.add(remainder);
            i++;
            j++;
        }

        while(i < a1.size())
        {
            sum += quotient + a1.get(i);
            int remainder = sum % 10;
            quotient = sum / 10;
            res.add(remainder);
            i++;
        }

        while(j < a2.size())
        {
            sum += quotient + a2.get(j);
            int remainder = sum % 10;
            quotient = sum / 10;
            res.add(remainder);
            j++;
        }

        for(int num : res)
        {
            System.out.println(num+" ");
        }
    }
}