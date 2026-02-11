import java.util.*;

class Merge_Sort{
    static int cnt = 0;
    
    public static void merge(List<Integer> arr, int low, int mid, int high)
    {
        List<Integer> temp = new ArrayList<>();

        int left = low;
        int right = mid + 1;

        while(left <= mid && right <= high)
        {
            if(arr.get(left) <= arr.get(right))
            {
                temp.add(arr.get(left));
                left++;
            }
            else
            {
                temp.add(arr.get(right));
                cnt += (mid - left + 1);
                right++;
            }
        }

        while(left <= mid)
        {
            temp.add(arr.get(left));
                left++;
        }

        while(right <= high)
        {
            temp.add(arr.get(right));
                right++;
        }

        for(int i = low; i <= high; i++)
        {
            arr.set(i, temp.get(i - low));
        }
    }

    public static void mergeSort(List<Integer> arr, int low, int high)
    {
        if(low >= high) return;

        int mid = (low + high) / 2;

        mergeSort(arr, low, mid);
        mergeSort(arr, mid + 1, high);
        merge(arr, low, mid, high);
    }
    public static void main(String[] args) {

        List<Integer> arr = new ArrayList<>(Arrays.asList(5,3,2,1,4));

        System.out.println(arr);

        int low = 0, high = arr.size() - 1;
        mergeSort(arr, low, high);

        System.out.println(cnt);
    }
}